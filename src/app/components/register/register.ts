import { ChangeDetectorRef, Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { MessageService } from 'primeng/api';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register-component',
  templateUrl: './register.html',
  styleUrl: './register.css',
  standalone: false
})
export class RegisterComp {
  username: string = '';
  password: string = '';
  confirmPassword: string = '';

  isLoading = false;

  constructor(
    private authService: AuthService,
    private messageService: MessageService,
    private router: Router,
    private cdr:ChangeDetectorRef
  ) { }

  register() {
    this.isLoading = true;
    this.cdr.detectChanges();
    if (this.password !== this.confirmPassword) {
      this.messageService.add({
        severity: 'error',
        summary: 'Error',
        detail: 'Passwords do not match'
      });
      return;
    }

    const data = {
      username: this.username,
      password: this.password
    };

    

    this.authService.register(data).subscribe({
      next: () => {


        this.messageService.add({
          severity: 'success',
          summary: 'Success',
          detail: 'User created 🔥'
        });


        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 1500);
      },

      error: (err) => {
        console.error(err);
        this.isLoading = false;
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Error creating user'
        });
      }
    });
  }
}
