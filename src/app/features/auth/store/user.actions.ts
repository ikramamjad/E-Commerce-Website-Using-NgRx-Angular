import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { User } from '../../../shared/models/user.model';

export const UserActions = createActionGroup({
  source: 'User',
  events: {
    login: props<{ username: string; password: string }>(),
    loginSuccess: props<{ user: User }>(),
    loginFailure: props<{ error: string }>(),
    logout: emptyProps()
  }
});
