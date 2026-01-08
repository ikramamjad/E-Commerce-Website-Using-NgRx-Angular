import { createReducer, on } from '@ngrx/store';
import { CartActions } from './cart.actions';
import { CartItem } from './cart.models';

export const cartFeatureKey = 'cart';

export interface CartState {
  items: Record<string, CartItem>;
}

export const initialCartState: CartState = {
  items: {}
};

export const cartReducer = createReducer(
  initialCartState,
  on(CartActions.loadCartSuccess, (state, { items }) => ({
    ...state,
    items
  })),
  on(CartActions.addToCart, (state, { product, quantity }) => {
    const existing = state.items[product.id];
    const nextQuantity = (existing?.quantity ?? 0) + Math.max(1, quantity);
    return {
      ...state,
      items: {
        ...state.items,
        [product.id]: {
          productId: product.id,
          quantity: nextQuantity,
          unitPrice: product.price
        }
      }
    };
  }),
  on(CartActions.updateCartItemQuantity, (state, { productId, quantity }) => {
    if (!state.items[productId]) {
      return state;
    }
    if (quantity <= 0) {
      const nextItems = { ...state.items };
      delete nextItems[productId];
      return { ...state, items: nextItems };
    }
    return {
      ...state,
      items: {
        ...state.items,
        [productId]: {
          ...state.items[productId],
          quantity
        }
      }
    };
  }),
  on(CartActions.removeFromCart, (state, { productId }) => {
    if (!state.items[productId]) {
      return state;
    }
    const nextItems = { ...state.items };
    delete nextItems[productId];
    return { ...state, items: nextItems };
  }),
  on(CartActions.clearCart, (state) => ({ ...state, items: {} }))
);
