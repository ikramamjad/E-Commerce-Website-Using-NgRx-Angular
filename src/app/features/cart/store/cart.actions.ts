import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { Product } from '../../../shared/models/product.model';
import { CartItem } from './cart.models';

export const CartActions = createActionGroup({
  source: 'Cart',
  events: {
    initCart: emptyProps(),
    loadCartSuccess: props<{ items: Record<string, CartItem> }>(),
    addToCart: props<{ product: Product; quantity: number }>(),
    removeFromCart: props<{ productId: string }>(),
    updateCartItemQuantity: props<{ productId: string; quantity: number }>(),
    clearCart: emptyProps()
  }
});
