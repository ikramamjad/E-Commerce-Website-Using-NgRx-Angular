import { Injectable } from '@angular/core';
import { Observable, delay, throwError, of } from 'rxjs';
import { User } from '../../../shared/models/user.model';

@Injectable({ providedIn: 'root' })
export class AuthApiService {
  login(username: string, password: string): Observable<User> {
    if (!username || !password) {
      return throwError(() => new Error('Username and password are required.')).pipe(delay(500));
    }

    const user: User = {
      id: 'u-1000',
      username,
      email: `${username}@example.com`,
      name: username
    };

    return of(user).pipe(delay(700));
  }
}
