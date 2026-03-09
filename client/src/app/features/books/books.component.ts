import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Book, BookService } from '../../core/services/book.service';

@Component({
  standalone: true,
  selector: 'app-books',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './books.component.html',
  styleUrl: './books.component.css'
})
export class BooksComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly bookService = inject(BookService);

  books: Book[] = [];
  error = '';
  editingBookId: string | null = null;

  form = this.fb.group({
    title: ['', [Validators.required]],
    author: ['', [Validators.required]],
    price: [0, [Validators.required, Validators.min(0)]],
    category: ['General', [Validators.required]],
    description: ['']
  });

  ngOnInit(): void {
    this.loadBooks();
  }

  loadBooks(): void {
    this.bookService.getAll().subscribe({
      next: (books) => {
        this.books = books;
      },
      error: (err) => {
        this.error = err?.error?.message ?? 'Failed to load books';
      }
    });
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.error = '';
    const payload = this.form.getRawValue() as Omit<Book, '_id'>;

    if (this.editingBookId) {
      this.bookService.update(this.editingBookId, payload).subscribe({
        next: () => {
          this.resetForm();
          this.loadBooks();
        },
        error: (err) => {
          this.error = err?.error?.message ?? 'Failed to update book';
        }
      });
      return;
    }

    this.bookService.create(payload).subscribe({
      next: () => {
        this.resetForm();
        this.loadBooks();
      },
      error: (err) => {
        this.error = err?.error?.message ?? 'Failed to create book';
      }
    });
  }

  editBook(book: Book): void {
    this.editingBookId = book._id;
    this.form.patchValue({
      title: book.title,
      author: book.author,
      price: book.price,
      category: book.category,
      description: book.description
    });
  }

  removeBook(bookId: string): void {
    this.bookService.delete(bookId).subscribe({
      next: () => {
        if (this.editingBookId === bookId) {
          this.resetForm();
        }
        this.loadBooks();
      },
      error: (err) => {
        this.error = err?.error?.message ?? 'Failed to delete book';
      }
    });
  }

  resetForm(): void {
    this.editingBookId = null;
    this.form.reset({
      title: '',
      author: '',
      price: 0,
      category: 'General',
      description: ''
    });
  }
}
