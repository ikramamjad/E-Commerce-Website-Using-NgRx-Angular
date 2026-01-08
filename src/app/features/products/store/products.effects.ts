import { Injectable, inject } from '@angular/core';
import { Actions, ROOT_EFFECTS_INIT, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, mergeMap, of } from 'rxjs';
import { ProductsApiService } from '../data-access/products-api.service';
import { ProductsActions } from './products.actions';

@Injectable()
export class ProductsEffects {
  private readonly actions$ = inject(Actions);
  private readonly api = inject(ProductsApiService);

  init$ = createEffect(() =>
    this.actions$.pipe(ofType(ROOT_EFFECTS_INIT), map(() => ProductsActions.loadProducts()))
  );

  loadProducts$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ProductsActions.loadProducts),
      mergeMap(() =>
        this.api.loadProducts().pipe(
          map((products) => ProductsActions.loadProductsSuccess({ products })),
          catchError((err: unknown) =>
            of(
              ProductsActions.loadProductsFailure({
                error: err instanceof Error ? err.message : 'Unknown error'
              })
            )
          )
        )
      )
    )
  );
}

