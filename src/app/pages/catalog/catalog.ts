import { Component, inject, signal, computed, OnInit } from '@angular/core';
import { BookService } from '../../core/services/book.service';
import { BookCard } from '../../shared/components/book-card/book-card';
import { Book, GENRES, Genre } from '../../core/models/book.model';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-catalog',
  imports: [BookCard, FormsModule],
  templateUrl: './catalog.html',
  styleUrl: './catalog.scss',
})
export class Catalog implements OnInit {
  private bookService = inject(BookService);

  protected books = signal<Book[]>([]);
  protected loading = signal(true);
  protected error = signal('');

  // ── Filtros ─────────────────────────────────────────────
  protected search = signal('');
  protected selectedGenre = signal<Genre | ''>('');
  protected readonly genres = GENRES;

  // ── Paginación ──────────────────────────────────────────
  readonly PAGE_SIZE = 12; // libros por página
  protected currentPage = signal(1);

  // computed() recalcula automáticamente cuando cambian los signals que lee.
  // filteredBooks depende de books, search y selectedGenre.
  protected filteredBooks = computed(() => {
    const term = this.search().toLowerCase();
    const genre = this.selectedGenre();
    return this.books().filter((b) => {
      const matchText =
        !term ||
        b.title.toLowerCase().includes(term) ||
        b.author.toLowerCase().includes(term);
      const matchGenre = !genre || b.genre === genre;
      return matchText && matchGenre;
    });
  });

  // Total de páginas según los libros filtrados
  protected totalPages = computed(() =>
    Math.max(1, Math.ceil(this.filteredBooks().length / this.PAGE_SIZE))
  );

  // Solo los libros de la página actual
  protected pagedBooks = computed(() => {
    const start = (this.currentPage() - 1) * this.PAGE_SIZE;
    return this.filteredBooks().slice(start, start + this.PAGE_SIZE);
  });

  // Array de páginas para el template. null actúa como separador ("...")
  // Ejemplo con 10 páginas estando en pág 5: [1, null, 4, 5, 6, null, 10]
  protected pageRange = computed<(number | null)[]>(() => {
    const total = this.totalPages();
    const current = this.currentPage();

    if (total <= 7) {
      return Array.from({ length: total }, (_, i) => i + 1);
    }
    if (current <= 4) {
      return [1, 2, 3, 4, 5, null, total];
    }
    if (current >= total - 3) {
      return [1, null, total - 4, total - 3, total - 2, total - 1, total];
    }
    return [1, null, current - 1, current, current + 1, null, total];
  });

  ngOnInit() {
    this.bookService.getAll().subscribe({
      next: (data) => {
        this.books.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('No se pudo cargar el catálogo. Verifica que la API esté activa.');
        this.loading.set(false);
      },
    });
  }

  // Al cambiar filtros, siempre vuelve a la primera página
  protected onSearch(value: string) {
    this.search.set(value);
    this.currentPage.set(1);
  }

  protected onGenreChange(value: string) {
    this.selectedGenre.set(value as Genre | '');
    this.currentPage.set(1);
  }

  protected clearFilters() {
    this.search.set('');
    this.selectedGenre.set('');
    this.currentPage.set(1);
  }

  protected goToPage(page: number) {
    if (page < 1 || page > this.totalPages()) return;
    this.currentPage.set(page);
    // Sube suavemente al inicio del grid al cambiar de página
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
