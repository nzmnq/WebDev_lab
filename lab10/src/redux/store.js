import { legacy_createStore as createStore } from 'redux';
import rootReducer from './reducers';

const CART_STORAGE_KEY = 'myheli_cart_v1';

const loadCartState = () => {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return undefined;
    }
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) {
      return undefined;
    }
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.items)) {
      return undefined;
    }

    const items = parsed.items
      .filter(
        (item) =>
          item &&
          item.id !== undefined &&
          item.id !== null &&
          !Number.isNaN(Number(item.id))
      )
      .map((item) => ({
        id: Number(item.id),
        name: String(item.name || ''),
        category: String(item.category || 'civilian'),
        passengers: Number(item.passengers) || 0,
        maxSpeed: Number(item.maxSpeed) || 0,
        description: String(item.description || ''),
        image: String(item.image || ''),
        quantity: Math.floor(Number(item.quantity) || 0)
      }))
      .filter((item) => item.quantity >= 1);

    return {
      cart: { items }
    };
  } catch (err) {
    return undefined;
  }
};

const saveCartState = (cartState) => {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return;
    }
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartState));
  } catch (err) {
    // Ignore storage quota/access errors
  }
};

/**
 * Create an isolated Redux store instance without localStorage side effects.
 */
export const createAppStore = (preloadedState) => {
  const devTools =
    typeof window !== 'undefined' && window.__REDUX_DEVTOOLS_EXTENSION__
      ? window.__REDUX_DEVTOOLS_EXTENSION__()
      : undefined;

  return createStore(rootReducer, preloadedState, devTools);
};

const store = createAppStore(loadCartState());

store.subscribe(() => {
  saveCartState(store.getState().cart);
});

export default store;
