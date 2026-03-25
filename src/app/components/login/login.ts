import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { MessageService } from 'primeng/api';

@Component({
  selector: 'app-login-component',
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
  standalone:false,
})
export class Logincomp {

   username = '';
  password = '';

  constructor(
    private authService: AuthService,
    private router: Router,
    private messageService: MessageService
  ) {}

  login() {

    const data = {
      username: this.username,
      password: this.password
    };

    this.authService.login(data).subscribe({

      next: (res:any) => {
        localStorage.setItem('token', res.token);
      
        setTimeout(() => {
          this.router.navigate(['/home']); 
        }, 1000);
      },

      error: (err: any) => {
        console.error(err);

        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Invalid credentials'
        });
      }
    });
  }
}

