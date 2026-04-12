import { Component, signal } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl:'./app.html',
  styleUrl: './app.css',
  standalone:false
})
export class App {
  protected readonly title = signal('army-optimizer-web');


  constructor(public router: Router) {}

  showHeader(): boolean {
    return !['/login', '/register', '/landingPage'].includes(this.router.url);
  }

  
}
