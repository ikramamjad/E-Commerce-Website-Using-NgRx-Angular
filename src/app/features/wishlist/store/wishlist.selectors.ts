import { createFeatureSelector, createSelector } from '@ngrx/store';
import { selectProductsEntities } from '../../products/store/products.selectors';
import { wishlistFeatureKey, WishlistState } from './wishlist.reducer';

export const selectWishlistState =
  createFeatureSelector<WishlistState>(wishlistFeatureKey);

export const selectWishlistProductIds = createSelector(
  selectWishlistState,
  (state) => state.items
);

export const selectWishlistItems = createSelector(
  selectWishlistProductIds,
  selectProductsEntities,
  (productIds, entities) =>
    productIds.map((id) => entities[id]).filter((x): x is NonNullable<typeof x> => !!x)
);
