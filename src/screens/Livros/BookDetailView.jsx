import { Link } from 'react-router-dom';
import EntryList from '../../components/EntryList';
import './Livros.css';

export function BookDetailView({ bookTitle, records, loading, error, onSelectRecord }) {
  if (loading) {
    return <main className="book-list-container"><div className="loading">Carregando conteúdos...</div></main>;
  }

  if (error) {
    return <main className="book-list-container"><div className="error">{error}</div></main>;
  }

  if (records.length === 0) {
    return (
      <main className="book-list-container">
        <Link className="book-record-link" to="/livros">Voltar para livros</Link>
        <div className="empty">Não há conteúdos associados a este livro.</div>
      </main>
    );
  }

  return (
    <main className="book-list-container">
      <Link className="book-record-link" to="/livros">Voltar para livros</Link>
      <header className="book-list-header">
        <h1>{bookTitle}</h1>
        <p>{records.length} {records.length === 1 ? 'conteúdo relacionado' : 'conteúdos relacionados'}</p>
      </header>
      <EntryList
        entries={records}
        onSelectEntry={onSelectRecord}
        entryLabel="conteúdo"
        listLabel={`Conteúdos relacionados a ${bookTitle}`}
      />
    </main>
  );
}
