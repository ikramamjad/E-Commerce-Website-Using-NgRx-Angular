import { createReducer, on } from '@ngrx/store';
import { User } from '../../../shared/models/user.model';
import { UserActions } from './user.actions';

export const userFeatureKey = 'user';

export interface UserState {
  currentUser: User | null;
  loading: boolean;
  error: string | null;
}

export const initialUserState: UserState = {
  currentUser: null,
  loading: false,
  error: null
};

export const userReducer = createReducer(
  initialUserState,
  on(UserActions.login, (state) => ({ ...state, loading: true, error: null })),
  on(UserActions.loginSuccess, (state, { user }) => ({
    ...state,
    currentUser: user,
    loading: false,
    error: null
  })),
  on(UserActions.loginFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  })),
  on(UserActions.logout, (state) => ({ ...state, currentUser: null, error: null }))
);

