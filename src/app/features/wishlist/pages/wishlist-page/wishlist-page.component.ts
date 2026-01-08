import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { RouterModule } from '@angular/router';
import { Product } from '../../../../shared/models/product.model';
import { WishlistActions } from '../../store/wishlist.actions';
import * as WishlistSelectors from '../../store/wishlist.selectors';
import { CartActions } from '../../../cart/store/cart.actions';

@Component({
  selector: 'app-wishlist-page',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './wishlist-page.component.html',
  styleUrls: ['./wishlist-page.component.scss']
})
export class WishlistPageComponent {
  private store = inject(Store);
  
  wishlistItems$: Observable<Product[]>;

  constructor() {
    this.wishlistItems$ = this.store.select(WishlistSelectors.selectWishlistItems);
  }

  removeFromWishlist(productId: string): void {
    this.store.dispatch(WishlistActions.removeFromWishlist({ productId }));
  }

  addToCart(product: Product): void {
    this.store.dispatch(CartActions.addToCart({ product, quantity: 1 }));
  }
}
