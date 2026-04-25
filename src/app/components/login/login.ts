import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { MessageService } from 'primeng/api';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-login-component',
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
  standalone: false,
})
export class Logincomp {

  isLoading = false;
  username = '';
  password = '';

  constructor(
    private authService: AuthService,
    private router: Router,
    private messageService: MessageService,
    private route: ActivatedRoute
  ) { }

  login() {
    const returnUrl = this.route.snapshot.queryParams['returnUrl'];

    const data = {
      username: this.username,
      password: this.password
    };
    this.isLoading = true;

    this.authService.login(data).subscribe({

      next: () => {
        setTimeout(() => {
          if (returnUrl) {
            this.router.navigate([returnUrl]);
          } else {
            this.router.navigate(['/landingPage']);
          }
        }, 1000);
      },

      error: (err: any) => {
        console.error(err);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Invalid credentials'
        });
        this.isLoading=false;
      }
    });
  }
}

