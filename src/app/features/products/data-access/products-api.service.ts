import { Injectable } from '@angular/core';
import { Observable, delay, of, throwError } from 'rxjs';
import { Product } from '../../../shared/models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductsApiService {
  loadProducts(): Observable<Product[]> {
    const products: Product[] = [
      {
        id: 'p-1000',
        name: 'Trail Running Shoes',
        price: 129.99,
        imageUrl:
          'https://images.unsplash.com/photo-1528701800489-20be9c01f6b7?auto=format&fit=crop&w=900&q=80',
        rating: 4.6,
        reviewCount: 842,
        description:
          'Lightweight trail runners with responsive cushioning and a durable outsole for mixed terrain.',
        category: 'Footwear',
        stock: 24
      },
      {
        id: 'p-1001',
        name: 'Everyday Backpack',
        price: 79.0,
        imageUrl:
          'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80',
        rating: 4.3,
        reviewCount: 412,
        description:
          'A compact backpack with a padded laptop sleeve and quick-access pockets for daily essentials.',
        category: 'Bags',
        stock: 17
      },
      {
        id: 'p-1002',
        name: 'Noise-Cancelling Headphones',
        price: 199.5,
        imageUrl:
          'https://images.unsplash.com/photo-1518441983942-14b85d4f0f9b?auto=format&fit=crop&w=900&q=80',
        rating: 4.8,
        reviewCount: 1560,
        description:
          'Over-ear headphones with adaptive noise cancellation and up to 30 hours of battery life.',
        category: 'Electronics',
        stock: 9
      },
      {
        id: 'p-1003',
        name: 'Stainless Steel Water Bottle',
        price: 24.99,
        imageUrl:
          'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=900&q=80',
        rating: 4.4,
        reviewCount: 298,
        description:
          'Double-wall insulated bottle that keeps drinks cold for 24 hours or hot for 12 hours.',
        category: 'Outdoors',
        stock: 63
      },
      {
        id: 'p-1004',
        name: 'Minimal Desk Lamp',
        price: 49.99,
        imageUrl:
          'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=900&q=80',
        rating: 4.1,
        reviewCount: 131,
        description:
          'Warm LED desk lamp with a dimmer and a sleek silhouette for modern workspaces.',
        category: 'Home',
        stock: 21
      },
      {
        id: 'p-1005',
        name: 'Cotton Crew T-Shirt',
        price: 19.99,
        imageUrl:
          'https://images.unsplash.com/photo-1520975916090-3105956dac38?auto=format&fit=crop&w=900&q=80',
        rating: 4.2,
        reviewCount: 620,
        description:
          'Soft cotton tee with a classic fit and reinforced seams for everyday wear.',
        category: 'Apparel',
        stock: 40
      }
    ];

    const shouldFail = false;
    if (shouldFail) {
      return throwError(() => new Error('Failed to load products.')).pipe(delay(700));
    }

    return of(products).pipe(delay(700));
  }
}

