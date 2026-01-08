import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType, concatLatestFrom, ROOT_EFFECTS_INIT } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import { map, tap } from 'rxjs/operators';
import { BrowserStorageService } from '../../../core/platform/browser-storage.service';
import { CartActions } from './cart.actions';
import { selectCartItemsMap } from './cart.selectors';
import { CartItem } from './cart.models';

const CART_STORAGE_KEY = 'ngrx-ecommerce.cart.v1';

@Injectable()
export class CartEffects {
  private readonly actions$ = inject(Actions);
  private readonly store = inject(Store);
  private readonly storage = inject(BrowserStorageService);

  loadCart$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CartActions.initCart, ROOT_EFFECTS_INIT),
      map(() => {
        const stored = this.storage.getItem(CART_STORAGE_KEY);
        if (stored) {
          try {
            const items = JSON.parse(stored) as Record<string, CartItem>;
            if (typeof items === 'object' && items !== null) {
              return CartActions.loadCartSuccess({ items });
            }
          } catch (e) {
            console.error('Failed to parse cart from storage', e);
          }
        }
        return CartActions.loadCartSuccess({ items: {} });
      })
    )
  );

  persistCart$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(
          CartActions.addToCart,
          CartActions.removeFromCart,
          CartActions.updateCartItemQuantity,
          CartActions.clearCart
        ),
        concatLatestFrom(() => this.store.select(selectCartItemsMap)),
        tap(([, items]) => {
          this.storage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
        })
      ),
    { dispatch: false }
  );
}
