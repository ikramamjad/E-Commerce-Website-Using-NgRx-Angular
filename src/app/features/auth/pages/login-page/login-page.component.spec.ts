import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LoginPageComponent } from './login-page.component';
import { provideMockStore, MockStore } from '@ngrx/store/testing';
import { UserActions } from '../../store/user.actions';
import * as UserSelectors from '../../store/user.selectors';

describe('LoginPageComponent', () => {
  let component: LoginPageComponent;
  let fixture: ComponentFixture<LoginPageComponent>;
  let store: MockStore;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoginPageComponent],
      providers: [
        provideMockStore()
      ]
    }).compileComponents();

    store = TestBed.inject(MockStore);
    store.overrideSelector(UserSelectors.selectUserLoading, false);
    store.overrideSelector(UserSelectors.selectUserError, null);

    fixture = TestBed.createComponent(LoginPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should dispatch login action on submit', () => {
    const dispatchSpy = spyOn(store, 'dispatch');
    component.loginForm.setValue({ username: 'user', password: 'password' });
    component.onSubmit();
    expect(dispatchSpy).toHaveBeenCalledWith(UserActions.login({ username: 'user', password: 'password' }));
  });
});
