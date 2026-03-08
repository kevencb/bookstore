import { Component, inject, signal, OnInit, Input } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { BookService } from '../../core/services/book.service';
import { WishlistService } from '../../core/services/wishlist.service';
import { AuthService } from '../../core/services/auth.service';
import { Book } from '../../core/models/book.model';

@Component({
  selector: 'app-book-detail',
  imports: [RouterLink],
  templateUrl: './book-detail.html',
  styleUrl: './book-detail.scss',
})
export class BookDetail implements OnInit {
  // withComponentInputBinding() en app.config permite recibir el parámetro de ruta como @Input
  @Input() id!: string;

  private bookService = inject(BookService);
  private wishlistService = inject(WishlistService);
  protected auth = inject(AuthService);
  private router = inject(Router);

  protected book = signal<Book | null>(null);
  protected loading = signal(true);
  protected error = signal('');
  protected addedToWishlist = signal(false);

  readonly fallbackImage = 'https://placehold.co/300x450/1a1a2e/ffffff?text=Sin+Portada';

  ngOnInit() {
    this.bookService.getById(this.id).subscribe({
      next: (data) => {
        this.book.set(data);
        this.loading.set(false);
        // Comprueba si ya estaba en la wishlist
        this.addedToWishlist.set(this.wishlistService.isInWishlist(data._id));
      },
      error: () => {
        this.error.set('No se encontró el libro.');
        this.loading.set(false);
      },
    });
  }

  protected addToWishlist() {
    if (!this.auth.isLoggedIn()) {
      this.router.navigate(['/login']);
      return;
    }
    const b = this.book();
    if (b) {
      this.wishlistService.add(b);
      this.addedToWishlist.set(true);
    }
  }

  protected onImageError(event: Event) {
    (event.target as HTMLImageElement).src = this.fallbackImage;
  }

  protected formatDate(date: string): string {
    if (!date) return '—';
    return new Date(date).getFullYear().toString();
  }
}
