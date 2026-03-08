export type Genre =
  | 'Fantasía'
  | 'Ciencia Ficción'
  | 'Misterio'
  | 'Romance'
  | 'Historia'
  | 'Terror'
  | 'Juvenil'
  | 'Ensayo'
  | 'Poesía'
  | 'Aventura'
  | 'Drama'
  | 'Biografía';

export const GENRES: Genre[] = [
  'Fantasía',
  'Ciencia Ficción',
  'Misterio',
  'Romance',
  'Historia',
  'Terror',
  'Juvenil',
  'Ensayo',
  'Poesía',
  'Aventura',
  'Drama',
  'Biografía',
];

export interface Book {
  _id: string;
  title: string;
  author: string;
  genre: Genre;
  description: string;
  cover: string;
  publicationDate: string;
  recommended: boolean;
}
