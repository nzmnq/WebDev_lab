export const selectCartItems = (state) => state.cart.items;

export const selectCartTotalCount = (state) =>
  state.cart.items.reduce((sum, item) => sum + item.quantity, 0);

export const selectCartTotalPassengers = (state) =>
  state.cart.items.reduce(
    (sum, item) => sum + (Number(item.passengers) || 0) * item.quantity,
    0
  );

export const selectCartItemById = (id) => (state) =>
  state.cart.items.find((item) => Number(item.id) === Number(id));
