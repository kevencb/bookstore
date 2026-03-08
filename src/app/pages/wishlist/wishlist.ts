import { Component, inject, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { WishlistService } from '../../core/services/wishlist.service';
import { AuthService } from '../../core/services/auth.service';
import { Book } from '../../core/models/book.model';

@Component({
  selector: 'app-wishlist',
  imports: [RouterLink],
  templateUrl: './wishlist.html',
  styleUrl: './wishlist.scss',
})
export class Wishlist {
  private wishlistService = inject(WishlistService);
  protected auth = inject(AuthService);

  protected books = computed(() => this.wishlistService.getItems()());
  protected user = computed(() => this.auth.getUser()());

  protected remove(book: Book) {
    this.wishlistService.remove(book._id);
  }

  protected clearAll() {
    this.wishlistService.clear();
  }

  readonly fallbackImage = 'https://placehold.co/80x120/1a1a2e/ffffff?text=?';

  protected onImageError(event: Event) {
    (event.target as HTMLImageElement).src = this.fallbackImage;
  }
}
