import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductListComponent } from './product-list.component';
import { provideMockStore, MockStore } from '@ngrx/store/testing';
import { provideRouter } from '@angular/router';
import { By } from '@angular/platform-browser';
import * as ProductSelectors from '../../store/products.selectors';
import { ProductsActions } from '../../store/products.actions';

describe('ProductListComponent', () => {
  let component: ProductListComponent;
  let fixture: ComponentFixture<ProductListComponent>;
  let store: MockStore;

  const initialState = {
    products: {
      ids: [],
      entities: {},
      loading: false,
      error: null
    }
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductListComponent],
      providers: [
        provideMockStore({ initialState }),
        provideRouter([])
      ]
    }).compileComponents();

    store = TestBed.inject(MockStore);
    // Override selectors to ensure stable baseline
    store.overrideSelector(ProductSelectors.selectProductsLoading, false);
    store.overrideSelector(ProductSelectors.selectProductsError, null);
    store.overrideSelector(ProductSelectors.selectAllProducts, []);

    fixture = TestBed.createComponent(ProductListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should dispatch loadProducts on init', () => {
    const dispatchSpy = spyOn(store, 'dispatch');
    component.ngOnInit();
    expect(dispatchSpy).toHaveBeenCalledWith(ProductsActions.loadProducts());
  });

  it('should display products', () => {
    const mockProducts = [
      { 
        id: '1', 
        name: 'Test Product', 
        price: 10, 
        description: 'Desc', 
        imageUrl: 'img', 
        rating: 5, 
        category: 'test',
        reviewCount: 10,
        stock: 5
      }
    ];
    store.overrideSelector(ProductSelectors.selectAllProducts, mockProducts);
    store.refreshState();
    fixture.detectChanges();

    const productCards = fixture.debugElement.queryAll(By.css('.product-card'));
    expect(productCards.length).toBe(1);
    expect(productCards[0].nativeElement.textContent).toContain('Test Product');
  });
});
