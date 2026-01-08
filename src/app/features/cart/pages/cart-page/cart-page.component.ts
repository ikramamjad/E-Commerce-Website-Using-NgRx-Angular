import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { RouterModule } from '@angular/router';
import { CartItem } from '../../store/cart.models';
import { CartActions } from '../../store/cart.actions';
import * as CartSelectors from '../../store/cart.selectors';
import { Product } from '../../../../shared/models/product.model';
import * as ProductSelectors from '../../../products/store/products.selectors';
import { combineLatest, map } from 'rxjs';

@Component({
  selector: 'app-cart-page',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './cart-page.component.html',
  styleUrls: ['./cart-page.component.scss']
})
export class CartPageComponent {
  private store = inject(Store);
  
  cartItems$: Observable<(CartItem & { product?: Product })[]>;
  total$: Observable<number>;

  constructor() {
    this.total$ = this.store.select(CartSelectors.selectCartTotal);
    
    // We need to join cart items with product details
    const cartItemsOnly$ = this.store.select(CartSelectors.selectCartItems);
    const productsEntities$ = this.store.select(ProductSelectors.selectProductsEntities);

    this.cartItems$ = combineLatest([cartItemsOnly$, productsEntities$]).pipe(
      map(([items, entities]: [CartItem[], Record<string, Product | undefined>]) => {
        return items.map((item: CartItem) => ({
          ...item,
          product: entities[item.productId]
        }));
      })
    );
  }

  updateQuantity(productId: string, quantity: number): void {
    if (quantity > 0) {
      this.store.dispatch(CartActions.updateCartItemQuantity({ productId, quantity }));
    }
  }

  removeFromCart(productId: string): void {
    this.store.dispatch(CartActions.removeFromCart({ productId }));
  }

  clearCart(): void {
    this.store.dispatch(CartActions.clearCart());
  }
}
