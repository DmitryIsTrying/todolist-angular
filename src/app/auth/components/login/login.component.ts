import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/auth/services/auth.service';

@Component({
  selector: 'tdl-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent {
  loginForm = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.minLength(5)]),
    rememberMe: new FormControl(false),
  });

  authService = inject(AuthService);
  router = inject(Router);

  submitLogin() {
    if (!this.loginForm.valid) return;
    const payload = {
      email: this.loginForm.get('email')?.value ?? '',
      password: this.loginForm.get('password')?.value ?? '',
    };

    this.authService.login(payload).subscribe(() => {
      this.router.navigate(['/']);
    });
  }
}
