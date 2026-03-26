import { ChangeDetectorRef, Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { User } from '../../../models/user';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-welcome-message',
  templateUrl: './welcome-message.html',
  styleUrl: './welcome-message.css',
  standalone: false,
})
export class WelcomeMessage {

  username$!: Observable<User>;

  constructor(private authService: AuthService) {}

  ngOnInit() {
    this.username$ = this.authService.me();
  }
}

