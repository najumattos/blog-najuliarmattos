import { BookOpen, ChevronRight } from 'lucide-react';
import './Livros.css';

export function BookListView({ books, loading, error, onSelectBook }) {
  if (loading) {
    return <div className="book-list-container"><div className="loading">Carregando livros...</div></div>;
  }

  if (error) {
    return <div className="book-list-container"><div className="error">{error}</div></div>;
  }

  if (books.length === 0) {
    return <div className="book-list-container"><div className="empty">Nenhum livro disponível ainda.</div></div>;
  }

  return (
    <main className="book-list-container">
      <header className="book-list-header">
        <h1>Livros</h1>
        <p>Selecione um livro para ver os conteúdos relacionados.</p>
      </header>
      <ul className="book-title-list" aria-label="Lista de livros">
        {books.map((bookTitle) => (
          <li className="book-title-item" key={bookTitle}>
            <button
              type="button"
              className="book-title-button"
              onClick={() => onSelectBook?.(bookTitle)}
            >
              <BookOpen size={18} aria-hidden="true" />
              <span>{bookTitle}</span>
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          </li>
        ))}
      </ul>
    </main>
  );
}
