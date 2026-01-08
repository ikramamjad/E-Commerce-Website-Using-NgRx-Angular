import { createEntityAdapter, EntityState } from '@ngrx/entity';
import { createReducer, on } from '@ngrx/store';
import { Product } from '../../../shared/models/product.model';
import { ProductsActions } from './products.actions';

export const productsFeatureKey = 'products';

export interface ProductsState extends EntityState<Product> {
  loading: boolean;
  error: string | null;
}

export const productsAdapter = createEntityAdapter<Product>({
  selectId: (product) => product.id
});

export const initialProductsState: ProductsState = productsAdapter.getInitialState({
  loading: false,
  error: null
});

export const productsReducer = createReducer(
  initialProductsState,
  on(ProductsActions.loadProducts, (state) => ({
    ...state,
    loading: true,
    error: null
  })),
  on(ProductsActions.loadProductsSuccess, (state, { products }) =>
    productsAdapter.setAll(products, { ...state, loading: false, error: null })
  ),
  on(ProductsActions.loadProductsFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  }))
);

