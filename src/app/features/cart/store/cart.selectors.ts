import { createFeatureSelector, createSelector } from '@ngrx/store';
import { CartState, cartFeatureKey } from './cart.reducer';
import { CartItem } from './cart.models';
import { selectProductsEntities } from '../../products/store/products.selectors';

export const selectCartState = createFeatureSelector<CartState>(cartFeatureKey);

export const selectCartItemsMap = createSelector(
  selectCartState,
  (state) => state.items
);

export const selectCartItems = createSelector(selectCartItemsMap, (items): CartItem[] =>
  Object.values(items)
);

export const selectCartItemCount = createSelector(selectCartItems, (items) =>
  items.reduce((sum, item) => sum + item.quantity, 0)
);

export const selectCartTotal = createSelector(selectCartItems, (items) =>
  items.reduce((total, item) => total + item.unitPrice * item.quantity, 0)
);

export const selectCartLineItems = createSelector(
  selectCartItems,
  selectProductsEntities,
  (items, entities) =>
    items
      .map((item) => {
        const product = entities[item.productId];
        if (!product) {
          return null;
        }
        return {
          product,
          quantity: item.quantity,
          lineTotal: item.unitPrice * item.quantity
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null)
);
