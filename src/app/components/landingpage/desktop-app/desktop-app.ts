import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-desktop-app',
  templateUrl: './desktop-app.html',
  styleUrl: './desktop-app.css',
  standalone: false,
})
export class DesktopApp {
  
  images = [
    { itemImageSrc: 'assets/DesktopAppImages/home.png', thumbnailImageSrc: 'assets/DesktopAppImages/home.png' },
    { itemImageSrc: 'assets/DesktopAppImages/ArmyDetail.png', thumbnailImageSrc: 'assets/DesktopAppImages/ArmyDetail.png' },
    { itemImageSrc: 'assets/DesktopAppImages/OptimizedArmy.png', thumbnailImageSrc: 'assets/DesktopAppImages/OptimizedArmy.png' },
    { itemImageSrc: 'assets/DesktopAppImages/PaymentsHistory.png', thumbnailImageSrc: 'assets/DesktopAppImages/PaymentsHistory.png' },
    { itemImageSrc: 'assets/DesktopAppImages/SaveArmy.png', thumbnailImageSrc: 'assets/DesktopAppImages/SaveArmy.png' },
    { itemImageSrc: 'assets/DesktopAppImages/SiegeStep.png', thumbnailImageSrc: 'assets/DesktopAppImages/SiegeStep.png' },
    { itemImageSrc: 'assets/DesktopAppImages/SpellStep.png', thumbnailImageSrc: 'assets/DesktopAppImages/SpellStep.png' },
    { itemImageSrc: 'assets/DesktopAppImages/Summary.png', thumbnailImageSrc: 'assets/DesktopAppImages/Summary.png' },
    { itemImageSrc: 'assets/DesktopAppImages/TownhallSelection.png', thumbnailImageSrc: 'assets/DesktopAppImages/TownhallSelection.png' },
    { itemImageSrc: 'assets/DesktopAppImages/TroopSelector.png', thumbnailImageSrc: 'assets/DesktopAppImages/TroopSelector.png' }
  ];

   responsiveOptions = [
    { breakpoint: '1024px', numVisible: 5 },
    { breakpoint: '768px', numVisible: 3 },
    { breakpoint: '560px', numVisible: 1 }
  ];

  
  
  

  
}
