import { createReducer, on } from '@ngrx/store';
import { WishlistActions } from './wishlist.actions';

export const wishlistFeatureKey = 'wishlist';

export interface WishlistState {
  items: string[]; // List of product IDs
}

export const initialWishlistState: WishlistState = {
  items: []
};

export const wishlistReducer = createReducer(
  initialWishlistState,
  on(WishlistActions.loadWishlistSuccess, (state, { ids }) => ({
    ...state,
    items: ids
  })),
  on(WishlistActions.addToWishlist, (state, { productId }) => {
    if (state.items.includes(productId)) {
      return state;
    }
    return {
      ...state,
      items: [...state.items, productId]
    };
  }),
  on(WishlistActions.removeFromWishlist, (state, { productId }) => ({
    ...state,
    items: state.items.filter((id) => id !== productId)
  }))
);
