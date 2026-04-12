import { Component, HostListener } from '@angular/core';

@Component({
  selector: 'app-ready-to-dominate',
  templateUrl: './ready-to-dominate.html',
  styleUrl: './ready-to-dominate.css',
  standalone: false
})
export class ReadyToDominate {
    isScrolled = false;

  navLinks = [
    { name: 'Pricing', href: '#pricing' },
  ];

  @HostListener('window:scroll', [])
  onScroll() {
    this.isScrolled = window.scrollY > 10;
  }

  scrollTo(id: string) {
    const el = document.querySelector(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }
}
