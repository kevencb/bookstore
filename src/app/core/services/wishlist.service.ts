import { Injectable, signal, computed, inject, effect } from '@angular/core';
import { Book } from '../models/book.model';
import { AuthService } from './auth.service';

@Injectable({ providedIn: 'root' })
export class WishlistService {
  private auth = inject(AuthService);

  private items = signal<Book[]>([]);
  readonly count = computed(() => this.items().length);

  constructor() {
    // effect() se ejecuta cada vez que cambia el usuario (login / logout).
    // — Al hacer login:  carga la wishlist específica de ese usuario.
    // — Al hacer logout: vacía la wishlist en memoria.
    // Esto garantiza que cada usuario solo ve SUS libros.
    effect(() => {
      const user = this.auth.getUser()();
      if (user) {
        const stored = localStorage.getItem(this.keyFor(user._id));
        this.items.set(stored ? JSON.parse(stored) : []);
      } else {
        this.items.set([]);
      }
    });
  }

  // Genera la clave de localStorage específica para cada usuario
  private keyFor(userId: string): string {
    return `bookstore_wishlist_${userId}`;
  }

  // Clave del usuario actual (null si no hay sesión)
  private currentKey(): string | null {
    const user = this.auth.getUser()();
    return user ? this.keyFor(user._id) : null;
  }

  private save(books: Book[]) {
    const key = this.currentKey();
    if (key) localStorage.setItem(key, JSON.stringify(books));
  }

  getItems() {
    return this.items;
  }

  add(book: Book) {
    if (!this.isInWishlist(book._id)) {
      const updated = [...this.items(), book];
      this.items.set(updated);
      this.save(updated);
    }
  }

  remove(bookId: string) {
    const updated = this.items().filter((b) => b._id !== bookId);
    this.items.set(updated);
    this.save(updated);
  }

  isInWishlist(bookId: string): boolean {
    return this.items().some((b) => b._id === bookId);
  }

  clear() {
    const key = this.currentKey();
    if (key) localStorage.removeItem(key);
    this.items.set([]);
  }
}
