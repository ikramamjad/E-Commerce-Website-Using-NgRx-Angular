import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductDetailComponent } from './product-detail.component';
import { provideMockStore, MockStore } from '@ngrx/store/testing';
import { provideRouter, ActivatedRoute } from '@angular/router';
import * as ProductSelectors from '../../store/products.selectors';
import { CartActions } from '../../../cart/store/cart.actions';

describe('ProductDetailComponent', () => {
  let component: ProductDetailComponent;
  let fixture: ComponentFixture<ProductDetailComponent>;
  let store: MockStore;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductDetailComponent],
      providers: [
        provideMockStore(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              paramMap: {
                get: () => '1'
              }
            }
          }
        }
      ]
    }).compileComponents();

    store = TestBed.inject(MockStore);
    store.overrideSelector(ProductSelectors.selectProductById('1'), {
      id: '1',
      name: 'Test Product',
      price: 10,
      description: 'Desc',
      imageUrl: 'img',
      rating: 5,
      category: 'test',
      reviewCount: 10,
      stock: 5
    });

    fixture = TestBed.createComponent(ProductDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should dispatch addToCart action', () => {
    const dispatchSpy = spyOn(store, 'dispatch');
    const product = { 
      id: '1', 
      name: 'Test Product', 
      price: 10, 
      description: 'Desc', 
      imageUrl: 'img', 
      rating: 5, 
      category: 'test',
      reviewCount: 10,
      stock: 5
    };
    component.addToCart(product);
    expect(dispatchSpy).toHaveBeenCalledWith(CartActions.addToCart({ product, quantity: 1 }));
  });
});
