import {
  addToCart,
  clearCart,
  decrementQuantity,
  incrementQuantity,
  removeFromCart
} from './actions';
import {
  selectCartItemById,
  selectCartItems,
  selectCartTotalCount,
  selectCartTotalPassengers
} from './selectors';
import { createAppStore } from './store';

const sampleHeliOne = {
  id: 1,
  name: 'Sikorsky UH-60',
  category: 'military',
  passengers: 14,
  maxSpeed: 295,
  description: 'Багатоцільовий тактичний вертоліт армії США.',
  image: '/images/1.jpg'
};

const sampleHeliTwo = {
  id: 2,
  name: 'Boeing CH-47 Chinook',
  category: 'transport',
  passengers: 55,
  maxSpeed: 315,
  description: 'Важкий військово-транспортний вертоліт.',
  image: '/images/2.jpg'
};

describe('Redux shopping cart store', () => {
  test('starts with an empty items array', () => {
    const store = createAppStore();
    const state = store.getState();

    expect(selectCartItems(state)).toEqual([]);
    expect(selectCartTotalCount(state)).toBe(0);
    expect(selectCartTotalPassengers(state)).toBe(0);
  });

  test('addToCart adds a new helicopter with default quantity 1 and custom quantity', () => {
    const store = createAppStore();

    store.dispatch(addToCart(sampleHeliOne));
    store.dispatch(addToCart(sampleHeliTwo, 3));

    const state = store.getState();
    const items = selectCartItems(state);

    expect(items).toHaveLength(2);
    expect(items[0]).toMatchObject({ id: 1, name: 'Sikorsky UH-60', quantity: 1 });
    expect(items[1]).toMatchObject({ id: 2, name: 'Boeing CH-47 Chinook', quantity: 3 });
  });

  test('addToCart with existing ID (number or string) increments quantity without duplicating and preserves immutability', () => {
    const store = createAppStore();

    store.dispatch(addToCart(sampleHeliOne, 1));
    const prevItems = selectCartItems(store.getState());
    const prevFirstItem = prevItems[0];

    store.dispatch(addToCart({ ...sampleHeliOne, id: '1' }, 2));
    const nextItems = selectCartItems(store.getState());

    expect(nextItems).toHaveLength(1);
    expect(nextItems[0].quantity).toBe(3);
    expect(nextItems).not.toBe(prevItems);
    expect(nextItems[0]).not.toBe(prevFirstItem);
  });

  test('addToCart ignores invalid item payloads', () => {
    const store = createAppStore();
    store.dispatch(addToCart(null));
    store.dispatch(addToCart({ name: 'Missing ID' }));

    expect(selectCartItems(store.getState())).toEqual([]);
  });

  test('incrementQuantity increases quantity of only the targeted item', () => {
    const store = createAppStore();
    store.dispatch(addToCart(sampleHeliOne, 1));
    store.dispatch(addToCart(sampleHeliTwo, 2));

    store.dispatch(incrementQuantity(1));

    const state = store.getState();
    expect(selectCartItemById(1)(state).quantity).toBe(2);
    expect(selectCartItemById(2)(state).quantity).toBe(2);
  });

  test('decrementQuantity decreases quantity when > 1 and removes item when === 1', () => {
    const store = createAppStore();
    store.dispatch(addToCart(sampleHeliOne, 2));
    store.dispatch(addToCart(sampleHeliTwo, 1));

    store.dispatch(decrementQuantity(1));
    expect(selectCartItemById(1)(store.getState()).quantity).toBe(1);

    store.dispatch(decrementQuantity(1));
    expect(selectCartItemById(1)(store.getState())).toBeUndefined();
    expect(selectCartItems(store.getState())).toHaveLength(1);

    store.dispatch(decrementQuantity(2));
    expect(selectCartItems(store.getState())).toEqual([]);
  });

  test('removeFromCart deletes an item regardless of quantity', () => {
    const store = createAppStore();
    store.dispatch(addToCart(sampleHeliOne, 5));
    store.dispatch(addToCart(sampleHeliTwo, 2));

    store.dispatch(removeFromCart(1));

    const items = selectCartItems(store.getState());
    expect(items).toHaveLength(1);
    expect(items[0].id).toBe(2);
  });

  test('clearCart empties all items from the store', () => {
    const store = createAppStore();
    store.dispatch(addToCart(sampleHeliOne, 2));
    store.dispatch(addToCart(sampleHeliTwo, 3));

    store.dispatch(clearCart());

    const state = store.getState();
    expect(selectCartItems(state)).toEqual([]);
    expect(selectCartTotalCount(state)).toBe(0);
    expect(selectCartTotalPassengers(state)).toBe(0);
  });

  test('selectors compute total units, total passenger capacity, and item lookup accurately', () => {
    const store = createAppStore();
    store.dispatch(addToCart(sampleHeliOne, 2)); // 2 * 14 = 28 passengers
    store.dispatch(addToCart(sampleHeliTwo, 3)); // 3 * 55 = 165 passengers

    const state = store.getState();
    expect(selectCartTotalCount(state)).toBe(5);
    expect(selectCartTotalPassengers(state)).toBe(193);
    expect(selectCartItemById('2')(state)).toMatchObject({ id: 2, quantity: 3 });
    expect(selectCartItemById(999)(state)).toBeUndefined();
  });
});
