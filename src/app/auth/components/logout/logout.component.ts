import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/auth/services/auth.service';
import { TuiButtonModule } from '@taiga-ui/core';

@Component({
  selector: 'tdl-logout',
  standalone: true,
  imports: [CommonModule, TuiButtonModule],
  templateUrl: './logout.component.html',
  styleUrls: ['./logout.component.css'],
})
export class LogoutComponent {
  authService = inject(AuthService);
  router = inject(Router);

  handleLogout() {
    this.authService.logout().subscribe(() => {
      this.router.navigate(['/login']);
    });
  }
}
