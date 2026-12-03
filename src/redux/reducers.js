import { combineReducers } from 'redux';
import {
  ADD_TO_CART,
  CLEAR_CART,
  DECREMENT_QUANTITY,
  INCREMENT_QUANTITY,
  REMOVE_FROM_CART
} from './actionTypes';

export const initialCartState = {
  items: []
};

const normalizeHelicopter = (item) => ({
  id: Number(item.id),
  name: item.name || '',
  category: item.category || 'civilian',
  passengers: Number(item.passengers) || 0,
  maxSpeed: Number(item.maxSpeed) || 0,
  description: item.description || '',
  image: item.image || ''
});

/**
 * Reducer managing the shopping cart items slice.
 */
export const cartReducer = (state = initialCartState, action) => {
  switch (action.type) {
    case ADD_TO_CART: {
      const { item, quantity = 1 } = action.payload || {};
      if (!item || item.id === undefined || item.id === null) {
        return state;
      }

      const itemId = Number(item.id);
      if (Number.isNaN(itemId)) {
        return state;
      }

      const addQty = Math.max(1, Math.floor(Number(quantity) || 1));
      const normalized = normalizeHelicopter(item);
      const exists = state.items.some((existing) => Number(existing.id) === itemId);

      if (exists) {
        return {
          ...state,
          items: state.items.map((existing) =>
            Number(existing.id) === itemId
              ? {
                  ...existing,
                  ...normalized,
                  quantity: existing.quantity + addQty
                }
              : existing
          )
        };
      }

      return {
        ...state,
        items: [...state.items, { ...normalized, quantity: addQty }]
      };
    }

    case INCREMENT_QUANTITY: {
      const targetId = Number(action.payload?.id);
      return {
        ...state,
        items: state.items.map((item) =>
          Number(item.id) === targetId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      };
    }

    case DECREMENT_QUANTITY: {
      const targetId = Number(action.payload?.id);
      return {
        ...state,
        items: state.items.reduce((acc, item) => {
          if (Number(item.id) !== targetId) {
            acc.push(item);
            return acc;
          }
          if (item.quantity > 1) {
            acc.push({ ...item, quantity: item.quantity - 1 });
          }
          return acc;
        }, [])
      };
    }

    case REMOVE_FROM_CART: {
      const targetId = Number(action.payload?.id);
      return {
        ...state,
        items: state.items.filter((item) => Number(item.id) !== targetId)
      };
    }

    case CLEAR_CART: {
      return {
        ...state,
        items: []
      };
    }

    default:
      return state;
  }
};

const rootReducer = combineReducers({
  cart: cartReducer
});

export default rootReducer;
