import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule, RouterOutlet } from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { User } from './shared/models/user.model';
import * as CartSelectors from './features/cart/store/cart.selectors';
import * as UserSelectors from './features/auth/store/user.selectors';
import { UserActions } from './features/auth/store/user.actions';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'NgRx E-Commerce';
  private store = inject(Store);
  private router = inject(Router);

  cartCount$: Observable<number>;
  isAuthenticated$: Observable<boolean>;
  currentUser$: Observable<User | null>;

  constructor() {
    this.cartCount$ = this.store.select(CartSelectors.selectCartItemCount);
    this.isAuthenticated$ = this.store.select(UserSelectors.selectIsAuthenticated);
    this.currentUser$ = this.store.select(UserSelectors.selectCurrentUser);
  }

  logout(): void {
    this.store.dispatch(UserActions.logout());
    this.router.navigate(['/login']);
  }
}
