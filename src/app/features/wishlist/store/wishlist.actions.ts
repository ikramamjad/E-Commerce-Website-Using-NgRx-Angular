import { createActionGroup, emptyProps, props } from '@ngrx/store';

export const WishlistActions = createActionGroup({
  source: 'Wishlist',
  events: {
    initWishlist: emptyProps(),
    loadWishlistSuccess: props<{ ids: string[] }>(),
    addToWishlist: props<{ productId: string }>(),
    removeFromWishlist: props<{ productId: string }>()
  }
});
