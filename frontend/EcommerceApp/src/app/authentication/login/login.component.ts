import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { AuthService } from '../../service/auth/auth.service';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  imports: [CommonModule,ReactiveFormsModule,RouterLink],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent implements OnInit, OnDestroy {
  loginForm: FormGroup;
  invalidLogin = false;
  authSubscription: Subscription | undefined;
  isAuthenticatedSubscription: Subscription | undefined;


  private loginservice = inject(AuthService);
  private router = inject(Router);

  constructor(
    private fb: FormBuilder
  ) {
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required],
    });
  }

  ngOnInit() {
    if (this.loginservice.isUserLoggedIn()) {
      this.navigateToDashboard();
    }
  }

  checkLogin() {
    if (this.loginForm.valid) {
      const username = this.loginForm.value.username;
      const password = this.loginForm.value.password;

      this.authSubscription = this.loginservice
        .authenticate(username, password)
        .subscribe({
          error: (error) => {
            console.error('Login error:', error);
            this.invalidLogin = true;
            this.loginForm.reset();
          },
          complete: () => {
            console.log('Authentication Observable completed.');
          },
        });

      this.isAuthenticatedSubscription =
        this.loginservice.isAuthenticated$.subscribe((isAuthenticated) => {
          console.log(
            'isAuthenticated received in LoginComponent:',
            isAuthenticated
          );
          if (isAuthenticated) {
            this.invalidLogin = false;
            console.log('Navigating to dashboard from LoginComponent');
            this.navigateToDashboard();
          } else if (this.authSubscription && !this.authSubscription.closed) {
            this.invalidLogin = true;
            this.loginForm.reset();
          }
        });
    } else {
      Object.values(this.loginForm.controls).forEach((control) => {
        control.markAsTouched();
      });
    }
  }

  navigateToDashboard() {
    if (this.loginservice.isUserNotAdmin()) {
      console.log('navigating to user dashboard');
      this.router.navigate(['/user-dashboard']);
    } else {
      console.log('navigating to admin dashboard');
      this.router.navigate(['/admin-dashboard']);
    }
  }

  ngOnDestroy(): void {
    if (this.authSubscription) {
      this.authSubscription.unsubscribe();
    }
    if (this.isAuthenticatedSubscription) {
      this.isAuthenticatedSubscription.unsubscribe();
    }
  }
}