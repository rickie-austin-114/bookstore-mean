import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Book {
  _id: string;
  title: string;
  author: string;
  price: number;
  category: string;
  description: string;
}

@Injectable({ providedIn: 'root' })
export class BookService {
  private readonly http = inject(HttpClient);
  private readonly apiBase = 'http://localhost:5001/api/books';

  getAll(): Observable<Book[]> {
    return this.http.get<Book[]>(this.apiBase);
  }

  create(payload: Omit<Book, '_id'>): Observable<Book> {
    return this.http.post<Book>(this.apiBase, payload);
  }

  update(bookId: string, payload: Partial<Omit<Book, '_id'>>): Observable<Book> {
    return this.http.put<Book>(`${this.apiBase}/${bookId}`, payload);
  }

  delete(bookId: string): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${this.apiBase}/${bookId}`);
  }
}
