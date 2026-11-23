import { useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useBooks } from '../../hooks/useBooks';
import { useBookContent } from '../../hooks/useBookContent';
import { BookListView } from './BookListView';
import { BookDetailView } from './BookDetailView';
import { BookFileDetailView } from './BookFileDetailView';

export function BooksContainer() {
  const navigate = useNavigate();
  const { bookId, recordId } = useParams();
  const { records, bookTitles, loading, error } = useBooks();

  const selectedBookRecords = useMemo(
    () => records.filter((record) => record.livro === bookId),
    [records, bookId],
  );
  const selectedRecord = selectedBookRecords.find((record) => record.id === recordId);
  const bookContent = useBookContent(selectedRecord);

  const handleSelectBook = (bookTitle) => {
    navigate(`/livros/${encodeURIComponent(bookTitle)}`);
  };

  if (bookId) {
    if (recordId) {
      return (
        <BookFileDetailView
          record={selectedRecord}
          content={bookContent.content}
          loading={loading || bookContent.loading}
          error={error || bookContent.error}
          backPath={`/livros/${encodeURIComponent(bookId)}`}
        />
      );
    }

    return (
      <BookDetailView
        bookTitle={bookId}
        records={selectedBookRecords}
        loading={loading}
        error={error}
        onSelectRecord={(id) => navigate(`/livros/${encodeURIComponent(bookId)}/${encodeURIComponent(id)}`)}
      />
    );
  }

  return (
    <BookListView
      books={bookTitles}
      loading={loading}
      error={error}
      onSelectBook={handleSelectBook}
    />
  );
}
