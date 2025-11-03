import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { UserSignUp } from '../../model/user-model/userSignUp';
import { AuthService } from '../../service/auth/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-signup',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css'],
})
export class SignupComponent implements OnInit, OnDestroy {
  signupForm!: FormGroup;
  userSignUp: UserSignUp = new UserSignUp();
  errorMessage: string = '';
  signUpSubscription: Subscription | undefined;
  usernamePattern = '^[a-zA-Z][a-zA-Z0-9._-]*$'; // Starts with alphabet, followed by allowed chars
  namePattern = '^[a-zA-Z\\s]*$'; // Allows only alphabets and spaces
  passwordPattern = '^(?=.*[^a-zA-Z0-9])(?=.*[a-zA-Z])(?=.*[0-9])([^\\s]+)$';
  minUsernameLength = 5;
  minPasswordLength = 8;
  minNameLength = 2;

  private authService = inject(AuthService);
  private router = inject(Router);



  constructor(
    private formBuilder: FormBuilder,
  ) {}

    phoneNumberValidator(min: number, max: number) {
    return (control: AbstractControl): { [key: string]: any } | null => {
      if (control.value) {
        const phoneNumberStr = control.value.toString();
        if (phoneNumberStr.length < min || phoneNumberStr.length > max) {
          return { 'phoneNumberLength': true };
        }
      }
      return null;
    };
  }

  ngOnInit() {
    this.signupForm = this.formBuilder.group({
      firstName: [
        '',
        [Validators.required, Validators.pattern(this.namePattern), Validators.minLength(this.minNameLength)],
      ],
      lastName: [
        '',
        [Validators.required, Validators.pattern(this.namePattern), Validators.minLength(this.minNameLength)],
      ],
      phoneNumber: [
        '',
        [Validators.required, Validators.pattern('^[0-9]*$'), this.phoneNumberValidator(10, 10)],
      ],
      userName: [
        '',
        [
          Validators.required,
          Validators.pattern(this.usernamePattern),
          Validators.minLength(this.minUsernameLength),
        ],
      ],
      password: [
        '',
        [
          Validators.required,
          Validators.minLength(this.minPasswordLength),
          Validators.pattern(this.passwordPattern),
        ],
      ],
      userRole: ['CUSTOMER'], // Default value
    });
  }

  handleRegistrationError(error: any) {
    console.error('Registration error (Component):', error);
    console.log('Error Object:', error);
    console.log('error.error:', error.error);

    this.errorMessage = 'Registration failed. Please check your details.'; // Default message

    if (error.error) {
      if (typeof error.error === 'object' && error.error.message) {
        console.log('error.error is object with message:', error.error.message);
        this.errorMessage = error.error.message;
      } else if (typeof error.error === 'string') {
        console.log('error.error is string:', error.error);
        this.errorMessage = error.error;
      } else {
        console.log('error.error is object but no message:', error.error);
      }
    } else {
      console.log('error.error is falsy');
      this.errorMessage = 'An unexpected error occurred during registration.';
    }
    console.log('this.errorMessage (final):', this.errorMessage);
  }

  register() {
    if (this.signupForm.valid) {
      this.userSignUp = this.signupForm.value;
      console.log('Submitting registration (Component):', this.userSignUp);

      this.signUpSubscription = this.authService
        .registerUser(this.userSignUp)
        .subscribe({
          next: (registrationSuccessful) => {
            console.log(
              'Registration successful (Component - Next Value):',
              registrationSuccessful
            );

            if (registrationSuccessful === true) {
              console.log('Navigation condition met (Component).');
              this.router
                .navigate(['/login'], {
                  queryParams: { registered: 'true' },
                })
                .then(() => {
                  console.log('Navigation to /login completed (Component).');
                })
                .catch((error) => {
                  console.error('Navigation error (Component):', error);
                });
            } else {
              this.handleRegistrationError(
                'Registration was not successful (backend did not return true)'
              );
            }
          },
          error: (error) => {
            this.handleRegistrationError(error);
          },
        });
    } else {
      Object.values(this.signupForm.controls).forEach((control) => {
        control.markAsTouched();
      });
    }
  }

  ngOnDestroy(): void {
    if (this.signUpSubscription) {
      this.signUpSubscription.unsubscribe();
    }
  }
}