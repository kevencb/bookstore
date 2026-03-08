import { Component, inject, signal, OnInit } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { BookService } from '../../core/services/book.service';
import { Book, GENRES } from '../../core/models/book.model';

@Component({
  selector: 'app-admin',
  imports: [ReactiveFormsModule],
  templateUrl: './admin.html',
  styleUrl: './admin.scss',
})
export class Admin implements OnInit {
  private bookService = inject(BookService);
  private fb = inject(FormBuilder);

  protected books = signal<Book[]>([]);
  protected loading = signal(true);
  protected saving = signal(false);
  protected error = signal('');
  protected successMsg = signal('');

  // null = modo creación, string = ID del libro en edición
  protected editingId = signal<string | null>(null);
  protected showForm = signal(false);

  readonly genres = GENRES;

  protected form = this.fb.group({
    title:           ['', Validators.required],
    author:          ['', Validators.required],
    genre:           ['', Validators.required],
    description:     [''],
    cover:           [''],
    publicationDate: [''],
    recommended:     [false],
  });

  ngOnInit() {
    this.loadBooks();
  }

  private loadBooks() {
    this.loading.set(true);
    this.bookService.getAll().subscribe({
      next: (data) => { this.books.set(data); this.loading.set(false); },
      error: () => { this.error.set('Error al cargar libros.'); this.loading.set(false); },
    });
  }

  protected openCreateForm() {
    this.editingId.set(null);
    this.form.reset({ recommended: false });
    this.showForm.set(true);
    this.error.set('');
    this.successMsg.set('');
  }

  protected openEditForm(book: Book) {
    this.editingId.set(book._id);
    // Formatea la fecha para el input type="date" (YYYY-MM-DD)
    const dateValue = book.publicationDate
      ? new Date(book.publicationDate).toISOString().split('T')[0]
      : '';
    this.form.patchValue({ ...book, publicationDate: dateValue });
    this.showForm.set(true);
    this.error.set('');
    this.successMsg.set('');
  }

  protected cancelForm() {
    this.showForm.set(false);
    this.editingId.set(null);
    this.form.reset();
  }

  protected onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.saving.set(true);
    this.error.set('');
    const id = this.editingId();

    // Excluimos null, undefined y strings vacíos para no enviar campos
    // inválidos (ej. publicationDate:"" falla el cast a Date en Mongoose).
    // El booleano false se conserva porque !== '' y !== null/undefined.
    const payload: Partial<Book> = Object.fromEntries(
      Object.entries(this.form.value).filter(([, v]) => v !== null && v !== undefined && v !== '')
    ) as Partial<Book>;

    const request$ = id
      ? this.bookService.update(id, payload)
      : this.bookService.create(payload);

    request$.subscribe({
      next: () => {
        this.saving.set(false);
        this.successMsg.set(id ? 'Libro actualizado.' : 'Libro creado.');
        this.cancelForm();
        this.loadBooks();
      },
      error: (err) => {
        this.saving.set(false);
        const status = err.status;
        const msg = status === 401 ? 'Sesión expirada. Vuelve a iniciar sesión.'
          : status === 403    ? 'Sin permisos. Cierra sesión y vuelve a entrar con tu cuenta admin.'
          : err.error?.message
          || err.error?.error
          || (typeof err.error === 'string' ? err.error : null)
          || `Error ${status || 'de red'}`;
        this.error.set(msg);
      },
    });
  }

  protected deleteBook(book: Book) {
    if (!confirm(`¿Eliminar "${book.title}"?`)) return;
    this.bookService.delete(book._id).subscribe({
      next: () => {
        this.successMsg.set('Libro eliminado.');
        this.loadBooks();
      },
      error: () => this.error.set('Error al eliminar.'),
    });
  }

  // Lee la URL del campo en tiempo real para mostrar la preview
  // Angular re-evalúa este getter en cada ciclo de change detection
  get coverPreviewUrl(): string {
    return this.form.get('cover')?.value || '';
  }

  protected onImageError(event: Event) {
    // Si la URL no carga, muestra un placeholder en lugar de romperse
    (event.target as HTMLImageElement).src =
      'https://placehold.co/60x90/2a2a4a/555?text=?';
  }

  // Helpers para acceso en el template
  get titleCtrl()  { return this.form.get('title')!; }
  get authorCtrl() { return this.form.get('author')!; }
  get genreCtrl()  { return this.form.get('genre')!; }
}
