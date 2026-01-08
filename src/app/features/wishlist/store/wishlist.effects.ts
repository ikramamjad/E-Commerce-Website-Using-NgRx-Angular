import { Injectable, inject } from '@angular/core';
import { Actions, concatLatestFrom, createEffect, ofType, ROOT_EFFECTS_INIT } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import { map, tap } from 'rxjs/operators';
import { BrowserStorageService } from '../../../core/platform/browser-storage.service';
import { WishlistActions } from './wishlist.actions';
import { selectWishlistProductIds } from './wishlist.selectors';

const WISHLIST_STORAGE_KEY = 'ngrx-ecommerce.wishlist.v1';

@Injectable()
export class WishlistEffects {
  private readonly actions$ = inject(Actions);
  private readonly store = inject(Store);
  private readonly storage = inject(BrowserStorageService);

  loadWishlist$ = createEffect(() =>
    this.actions$.pipe(
      ofType(WishlistActions.initWishlist, ROOT_EFFECTS_INIT),
      map(() => {
        const stored = this.storage.getItem(WISHLIST_STORAGE_KEY);
        if (stored) {
          try {
            const ids = JSON.parse(stored);
            if (Array.isArray(ids)) {
              return WishlistActions.loadWishlistSuccess({ ids });
            }
          } catch (e) {
            console.error('Failed to parse wishlist from storage', e);
          }
        }
        return WishlistActions.loadWishlistSuccess({ ids: [] });
      })
    )
  );

  persistWishlist$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(WishlistActions.addToWishlist, WishlistActions.removeFromWishlist),
        concatLatestFrom(() => this.store.select(selectWishlistProductIds)),
        tap(([, ids]) => {
          this.storage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(ids));
        })
      ),
    { dispatch: false }
  );
}
