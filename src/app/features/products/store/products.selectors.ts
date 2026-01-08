import { createFeatureSelector, createSelector } from '@ngrx/store';
import { productsAdapter, productsFeatureKey, ProductsState } from './products.reducer';

export const selectProductsState =
  createFeatureSelector<ProductsState>(productsFeatureKey);

const adapterSelectors = productsAdapter.getSelectors();

export const selectAllProducts = createSelector(
  selectProductsState,
  adapterSelectors.selectAll
);

export const selectProductsEntities = createSelector(
  selectProductsState,
  adapterSelectors.selectEntities
);

export const selectProductsLoading = createSelector(
  selectProductsState,
  (state) => state.loading
);

export const selectProductsError = createSelector(
  selectProductsState,
  (state) => state.error
);

export const selectProductById = (productId: string) =>
  createSelector(selectProductsEntities, (entities) => entities[productId] ?? null);

