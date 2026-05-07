import { Component, HostListener, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ViewChild } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { Menu } from 'primeng/menu';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
  standalone: false
})
export class NavbarComponent implements OnInit {

  isScrolled = false;

  @ViewChild('menu') menu!: Menu;

  navLinks = [
    { name: 'Features', href: '#features' },
    { name: 'How it Works', href: '#how' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Contact', href: '#contact' },
    { name: 'Download', href: '#download' }
  ];

  menuItems: MenuItem[] = [];

  async ngOnInit() {
    this.menuItems = [
      {
        label: 'Features',
        command: () => this.scrollTo('#features')
      },
      {
        label: 'How it Works',
        command: () => this.scrollTo('#how')
      },
      {
        label: 'Pricing',
        command: () => this.scrollTo('#pricing')
      },
      {
        label: 'Contact',
        command: () => this.scrollTo('#contact')
      },
      {
        label: 'Download',
        command: () => this.scrollTo('#download')
      },
      {
        separator: true
      },
      {
        label: 'Launch App',
        icon: 'pi pi-arrow-up-right',
        command: () => this.launchApp()
      }
    ];
  }

  constructor(private router: Router) { }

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

  toggleMenu(event: any) {
    this.menu.toggle(event);
  }

  async launchApp() {
    const isLoggedIn = !!localStorage.getItem('token');

    if (isLoggedIn) {
      this.router.navigate(['/home']);
    } else {
      this.router.navigate(['/login'], {
        queryParams: { returnUrl: '/home' }
      });
    }
  }

  scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
}
