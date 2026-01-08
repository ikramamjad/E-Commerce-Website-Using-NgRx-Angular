import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { Product } from '../../../../shared/models/product.model';
import { ProductsActions } from '../../store/products.actions';
import * as ProductSelectors from '../../store/products.selectors';
import { CartActions } from '../../../cart/store/cart.actions';
import { WishlistActions } from '../../../wishlist/store/wishlist.actions';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.scss']
})
export class ProductListComponent implements OnInit {
  private store = inject(Store);

  products$: Observable<Product[]>;
  loading$: Observable<boolean>;
  error$: Observable<string | null>;

  constructor() {
    this.products$ = this.store.select(ProductSelectors.selectAllProducts);
    this.loading$ = this.store.select(ProductSelectors.selectProductsLoading);
    this.error$ = this.store.select(ProductSelectors.selectProductsError);
  }

  ngOnInit(): void {
    this.store.dispatch(ProductsActions.loadProducts());
  }

  addToCart(product: Product): void {
    this.store.dispatch(CartActions.addToCart({ product, quantity: 1 }));
  }

  addToWishlist(product: Product): void {
    this.store.dispatch(WishlistActions.addToWishlist({ productId: product.id }));
  }
}
