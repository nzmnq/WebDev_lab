import {
  ADD_TO_CART,
  CLEAR_CART,
  DECREMENT_QUANTITY,
  INCREMENT_QUANTITY,
  REMOVE_FROM_CART
} from './actionTypes';

/**
 * Create an action to add a helicopter to the shopping cart.
 */
export const addToCart = (item, quantity = 1) => ({
  type: ADD_TO_CART,
  payload: {
    item,
    quantity: Math.max(1, Math.floor(Number(quantity) || 1))
  }
});

/**
 * Create an action to increment a cart item's quantity by 1.
 */
export const incrementQuantity = (id) => ({
  type: INCREMENT_QUANTITY,
  payload: { id: Number(id) }
});

/**
 * Create an action to decrement a cart item's quantity by 1 (removes if 1).
 */
export const decrementQuantity = (id) => ({
  type: DECREMENT_QUANTITY,
  payload: { id: Number(id) }
});

/**
 * Create an action to remove a helicopter completely from the cart.
 */
export const removeFromCart = (id) => ({
  type: REMOVE_FROM_CART,
  payload: { id: Number(id) }
});

/**
 * Create an action to empty all items from the shopping cart.
 */
export const clearCart = () => ({
  type: CLEAR_CART
});
