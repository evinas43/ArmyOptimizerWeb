import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { ArmyService } from '../../services/army-service';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-home-header',
  templateUrl: './home-header.html',
  styleUrl: './home-header.css',
  standalone: false,
})
export class HomeHeader {

  showBalance=false;

  constructor(
    private authService: AuthService,
    private router: Router,
    private armyService: ArmyService,
    private cdr: ChangeDetectorRef
  ) { }


  tokens: number | null = null;

  async ngOnInit() {
    await this.loadTokens();
  }

  async loadTokens() {
    try {
      const res = await this.armyService.getTokens();
      this.tokens = res.tokens;
      this.cdr.detectChanges();
    } catch (err) {
      console.error(err);
    }
  }
  
  logout() {
    this.authService.logout();
    this.router.navigate(['/login'], { replaceUrl: true });
  }

  openBalance() {
    this.showBalance = true;
  }

}

