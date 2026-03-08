import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Book } from '../models/book.model';

@Injectable({ providedIn: 'root' })
export class BookService {
  private readonly API = 'https://gestor-libros-bc9g.onrender.com/api';

  constructor(private http: HttpClient) {}

  // GET /api/books — obtiene todos los libros
  getAll() {
    return this.http.get<Book[]>(`${this.API}/books`);
  }

  // GET /api/books/:id — obtiene un libro por su ID
  getById(id: string) {
    return this.http.get<Book>(`${this.API}/books/${id}`);
  }

  // GET /api/books/recommended — obtiene libros recomendados
  getRecommended() {
    return this.http.get<Book[]>(`${this.API}/books/recommended`);
  }

  // POST /api/books — crea un libro (requiere token admin)
  create(book: Partial<Book>) {
    return this.http.post<Book>(`${this.API}/books`, book);
  }

  // PUT /api/books/:id — actualiza un libro (requiere token admin)
  update(id: string, book: Partial<Book>) {
    return this.http.put<Book>(`${this.API}/books/${id}`, book);
  }

  // DELETE /api/books/:id — elimina un libro (requiere token admin)
  delete(id: string) {
    return this.http.delete(`${this.API}/books/${id}`);
  }
}
