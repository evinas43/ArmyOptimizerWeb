import { Component, HostListener } from '@angular/core';

@Component({
  selector: 'app-optimizer-preview',
  templateUrl: './optimizer-preview.html',
  styleUrl: './optimizer-preview.css',
  standalone: false
})
export class OptimizerPreview {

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
