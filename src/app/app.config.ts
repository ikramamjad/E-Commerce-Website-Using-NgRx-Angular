import { ApplicationConfig, isDevMode } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideClientHydration } from '@angular/platform-browser';
import { provideStore } from '@ngrx/store';
import { provideState } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { provideStoreDevtools } from '@ngrx/store-devtools';
import { productsFeatureKey, productsReducer } from './features/products/store/products.reducer';
import { ProductsEffects } from './features/products/store/products.effects';
import { cartFeatureKey, cartReducer } from './features/cart/store/cart.reducer';
import { CartEffects } from './features/cart/store/cart.effects';
import { wishlistFeatureKey, wishlistReducer } from './features/wishlist/store/wishlist.reducer';
import { WishlistEffects } from './features/wishlist/store/wishlist.effects';
import { userFeatureKey, userReducer } from './features/auth/store/user.reducer';
import { UserEffects } from './features/auth/store/user.effects';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideClientHydration(),
    provideStore(
      {},
      {
        runtimeChecks: {
          strictStateImmutability: true,
          strictActionImmutability: true,
          strictStateSerializability: true,
          strictActionSerializability: true
        }
      }
    ),
    provideState(productsFeatureKey, productsReducer),
    provideState(cartFeatureKey, cartReducer),
    provideState(wishlistFeatureKey, wishlistReducer),
    provideState(userFeatureKey, userReducer),
    provideEffects(ProductsEffects, CartEffects, WishlistEffects, UserEffects),
    provideStoreDevtools({
      maxAge: 25,
      logOnly: !isDevMode(),
      connectInZone: true
    })
  ]
};
