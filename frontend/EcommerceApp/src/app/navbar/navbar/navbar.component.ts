import { CommonModule } from '@angular/common';
import { Component, inject, computed, signal, Signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../service/auth/auth.service';

@Component({
  selector: 'app-navbar',
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {
  
  private authService = inject(AuthService);
  private router = inject(Router);

  isLoggedIn = signal(this.authService.isUserLoggedIn());

  userRole: Signal<string | null> = computed(() => {
    if (this.isLoggedIn()) {
      return this.authService.isUserAdmin() ? 'ADMIN' : 'CUSTOMER';
    }
    return null;
  });

  getUserId(): number | null {
    const userId = this.authService.getLoggedInUserId();
    return userId !== null ? Number(userId) : null;
  }

  signOut() {
    this.authService.logOut();
    this.isLoggedIn.set(false);
    this.router.navigate(['/']);
  }

  signin() {
    this.router.navigate(['/login']);
  }

  // Method to handle search functionality
  onSearch(query: string): void {
    const searchTerm = query.trim();
    if (searchTerm) {
      // Navigate to the search results page with the search term as a query parameter
      this.router.navigate(['/search-results'], { queryParams: { q: searchTerm } });
    }
  }
}