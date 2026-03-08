import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Book } from '../../../core/models/book.model';

@Component({
  selector: 'app-book-card',
  imports: [RouterLink],
  templateUrl: './book-card.html',
  styleUrl: './book-card.scss',
})
export class BookCard {
  // @Input() recibe datos del componente padre
  @Input({ required: true }) book!: Book;

  // URL de imagen por defecto si la portada no carga
  protected readonly fallbackImage = 'https://placehold.co/200x300/1a1a2e/ffffff?text=Sin+Portada';

  protected onImageError(event: Event) {
    (event.target as HTMLImageElement).src = this.fallbackImage;
  }
}
