import { ComponentFixture, TestBed } from '@angular/core/testing';
import { WishlistPageComponent } from './wishlist-page.component';
import { provideMockStore, MockStore } from '@ngrx/store/testing';
import { provideRouter } from '@angular/router';
import * as WishlistSelectors from '../../store/wishlist.selectors';
import { WishlistActions } from '../../store/wishlist.actions';

describe('WishlistPageComponent', () => {
  let component: WishlistPageComponent;
  let fixture: ComponentFixture<WishlistPageComponent>;
  let store: MockStore;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WishlistPageComponent],
      providers: [
        provideMockStore(),
        provideRouter([])
      ]
    }).compileComponents();

    store = TestBed.inject(MockStore);
    store.overrideSelector(WishlistSelectors.selectWishlistItems, []);

    fixture = TestBed.createComponent(WishlistPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should dispatch removeFromWishlist action', () => {
    const dispatchSpy = spyOn(store, 'dispatch');
    component.removeFromWishlist('1');
    expect(dispatchSpy).toHaveBeenCalledWith(WishlistActions.removeFromWishlist({ productId: '1' }));
  });
});
