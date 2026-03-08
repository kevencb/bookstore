import { Component, inject, computed, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { WishlistService } from '../../core/services/wishlist.service';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  protected auth = inject(AuthService);
  protected wishlist = inject(WishlistService);

  protected user = computed(() => this.auth.getUser()());
  protected isLoggedIn = computed(() => this.auth.isLoggedIn());
  protected isAdmin = computed(() => this.auth.isAdmin());
  protected wishlistCount = computed(() => this.wishlist.count());

  protected menuOpen = signal(false);

  protected toggleMenu() {
    this.menuOpen.update(v => !v);
  }

  protected closeMenu() {
    this.menuOpen.set(false);
  }

  protected logout() {
    this.auth.logout();
    this.closeMenu();
  }
}
