import { Injectable, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, mergeMap, of, tap } from 'rxjs';
import { AuthApiService } from '../data-access/auth-api.service';
import { UserActions } from './user.actions';

@Injectable()
export class UserEffects {
  private readonly actions$ = inject(Actions);
  private readonly authApi = inject(AuthApiService);
  private readonly router = inject(Router);

  login$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UserActions.login),
      mergeMap(({ username, password }) =>
        this.authApi.login(username, password).pipe(
          map((user) => UserActions.loginSuccess({ user })),
          catchError((err: unknown) =>
            of(
              UserActions.loginFailure({
                error: err instanceof Error ? err.message : 'Unknown error'
              })
            )
          )
        )
      )
    )
  );

  loginSuccessNavigate$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(UserActions.loginSuccess),
        tap(() => {
          void this.router.navigateByUrl('/products');
        })
      ),
    { dispatch: false }
  );

  logoutNavigate$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(UserActions.logout),
        tap(() => {
          void this.router.navigateByUrl('/login');
        })
      ),
    { dispatch: false }
  );
}
