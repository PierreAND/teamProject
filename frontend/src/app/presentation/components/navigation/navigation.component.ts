import { Component, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, Router, NavigationEnd } from '@angular/router';
import { Location } from '@angular/common';
import { AuthService } from '../../../infrastructure';

@Component({
  selector: 'app-navigation',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './navigation.component.html',
  styleUrls: ['./navigation.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class NavigationComponent {
  isMenuOpen = false;
  isLogged;
  constructor(
    private router: Router,
    private location: Location,
    private authService: AuthService
  ) {
    // Debug navigation events
    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        console.log('Navigation End:', {
          url: event.url,
          urlAfterRedirects: event.urlAfterRedirects,
          id: event.id
        });
      }
    });
      this.isLogged = this.authService.isLogged;
    }


  async goToList(event: Event) {
    event.preventDefault();
    event.stopPropagation();
    console.log('Attempting to navigate to list view');
    try {
      await this.router.navigateByUrl('/list');
      console.log('Current path after navigation:', this.location.path());
    } catch (error) {
      console.error('Navigation error:', error);
    }
    this.closeMenu();
  }

  closeMenu(): void {
    this.isMenuOpen = false;
  }

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }

  logout() {
    this.authService.logout().subscribe({
      error: (error: any) => {
        console.log(error)
      }
    });
  }
}
