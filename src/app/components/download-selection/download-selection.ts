import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-download-selection',
  templateUrl: './download-selection.html',
  styleUrl: './download-selection.css',
  standalone: false,
})
export class DownloadSelection implements OnInit {


  constructor(private router: Router, private authService: AuthService) { }

  ngOnInit() {
    setTimeout(() => {
      window.scrollTo(0, 0);
    }, 0);
  }


  goBack() {
    if (this.authService.isLoggedIn()) {

      this.router.navigate(['/home']);
    }
    else {
      this.router.navigate(['/landingPage']);
    }
  }


  selectedPlatform = 'windows';

  selectPlatform(platform: string) {
    this.selectedPlatform = platform;
  }

  get selectedPlatformLabel() {
    if (this.selectedPlatform === 'windows') return 'Windows';
    if (this.selectedPlatform === 'mac') return 'macOS';
    return 'Linux';
  }

  get selectedPlatformRequirements() {
    if (this.selectedPlatform === 'windows') return 'Windows 10/11 (64-bit)';
    if (this.selectedPlatform === 'mac') return 'macOS 11+';
    return 'Ubuntu / Debian';
  }

  async download() {
    window.open('https://elservidor.cat/~elcampalab/campalab/m0tutoria/curs2526/ericv2/');
  }

}
