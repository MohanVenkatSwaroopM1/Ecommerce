import {
  HttpClient,
  HttpResponse,
  HttpErrorResponse,
} from '@angular/common/http'; 
import { Injectable } from '@angular/core';
import {
  tap,
  catchError,
  of,
  Observable,
  Subject,
  map,
  throwError,
} from 'rxjs';
import { User } from '../../model/user-model/user';
import { UserSignUp } from '../../model/user-model/userSignUp';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  isAuthenticatedSubject = new Subject<boolean>();
  isAuthenticated$ = this.isAuthenticatedSubject.asObservable();

  constructor(private http: HttpClient) {}
  authenticateURL: string = 'http://localhost:8083/api/auth/login';
  authenticatedSignUpURL: string =
    'http://localhost:8083/api/auth/register';
  user!: User;
  users!: User[];
  userBackend: User = new User();

  authenticate(username: string, password: string): Observable<boolean> {
    this.user = new User();
    this.user.userName = username;
    this.user.password = password;

    return this.getUser(this.user).pipe(
      tap((data: any) => {
        this.userBackend.userName = data.userName;
        this.userBackend.role = data.role;
        sessionStorage.setItem('username', this.userBackend.userName);
        sessionStorage.setItem('role', this.userBackend.role);
        sessionStorage.setItem('userId', data.userId);
        this.isAuthenticatedSubject.next(true);
      }),
      catchError((error) => {
        console.error('Authentication failed:', error);
        this.isAuthenticatedSubject.next(false);
        return of(false);
      })
    );
  }

  registerUser(signUpData: UserSignUp): Observable<boolean> {
    return this.http
      .post(this.authenticatedSignUpURL, signUpData, { observe: 'response' })
      .pipe(
        map((response: HttpResponse<any>) => {
          console.log(
            'Map operator executed (Service). Status:',
            response.status
          );
          return response.status === 201;
        }),
        catchError((error: HttpErrorResponse) => {
          // Type the error as HttpErrorResponse
          console.error('Registration error (Service):', error);
          return throwError(error); // Re-throw the error
        })
      );
  }

  getUser(User: any): Observable<any> {
    return this.http.post<any>(this.authenticateURL, User);
  }

  getLoggedInUserId(): string | null {
    return sessionStorage.getItem('userId');
  }

  isUserLoggedIn() {
    let user = sessionStorage.getItem('username');
    let role = sessionStorage.getItem('role');
    return !(user === null && role === null);
  }
  isUserAdmin() {
    let role = sessionStorage.getItem('role');
    return role === 'ADMIN';
  }
  isUserNotAdmin() {
    let role = sessionStorage.getItem('role');
    return role === 'CUSTOMER';
  }

  logOut() {
    sessionStorage.removeItem('username');
    sessionStorage.removeItem('role');
    sessionStorage.removeItem('userId');
    sessionStorage.clear();
    localStorage.clear();
  }
}