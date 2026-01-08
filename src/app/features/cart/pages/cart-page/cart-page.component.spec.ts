import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CartPageComponent } from './cart-page.component';
import { provideMockStore, MockStore } from '@ngrx/store/testing';
import { provideRouter } from '@angular/router';
import * as CartSelectors from '../../store/cart.selectors';
import * as ProductSelectors from '../../../products/store/products.selectors';
import { CartActions } from '../../store/cart.actions';

describe('CartPageComponent', () => {
  let component: CartPageComponent;
  let fixture: ComponentFixture<CartPageComponent>;
  let store: MockStore;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CartPageComponent],
      providers: [
        provideMockStore(),
        provideRouter([])
      ]
    }).compileComponents();

    store = TestBed.inject(MockStore);
    
    // Default mock selectors
    store.overrideSelector(CartSelectors.selectCartTotal, 0);
    store.overrideSelector(CartSelectors.selectCartItems, []);
    store.overrideSelector(ProductSelectors.selectProductsEntities, {});

    fixture = TestBed.createComponent(CartPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should dispatch removeFromCart action', () => {
    const dispatchSpy = spyOn(store, 'dispatch');
    component.removeFromCart('1');
    expect(dispatchSpy).toHaveBeenCalledWith(CartActions.removeFromCart({ productId: '1' }));
  });

  it('should dispatch clearCart action', () => {
    const dispatchSpy = spyOn(store, 'dispatch');
    component.clearCart();
    expect(dispatchSpy).toHaveBeenCalledWith(CartActions.clearCart());
  });
});
