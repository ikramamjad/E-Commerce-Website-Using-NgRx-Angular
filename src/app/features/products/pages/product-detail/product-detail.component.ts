import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { Product } from '../../../../shared/models/product.model';
import * as ProductSelectors from '../../store/products.selectors';
import { CartActions } from '../../../cart/store/cart.actions';
import { WishlistActions } from '../../../wishlist/store/wishlist.actions';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './product-detail.component.html',
  styleUrls: ['./product-detail.component.scss']
})
export class ProductDetailComponent {
  private route = inject(ActivatedRoute);
  private store = inject(Store);
  
  product$: Observable<Product | null | undefined>;

  constructor() {
    const productId = this.route.snapshot.paramMap.get('id');
    this.product$ = this.store.select(ProductSelectors.selectProductById(productId || ''));
  }

  addToCart(product: Product): void {
    this.store.dispatch(CartActions.addToCart({ product, quantity: 1 }));
  }

  addToWishlist(product: Product): void {
    this.store.dispatch(WishlistActions.addToWishlist({ productId: product.id }));
  }
}
