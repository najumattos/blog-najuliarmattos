import { Calendar, User } from 'lucide-react';
import './EntryList.css';

function formatDate(dateValue) {
  return new Date(dateValue).toLocaleDateString('pt-BR');
}

function EntrySummary({ entry, showArrow = false }) {
  return (
    <>
      <div className="entry-list-main">
        <h3 className="entry-list-title">{entry.titulo}</h3>
        <div className="entry-list-meta">
          {entry.dataPostagem && (
            <span className="entry-list-meta-item">
              <Calendar size={14} aria-hidden="true" />
              <span>{formatDate(entry.dataPostagem)}</span>
            </span>
          )}
          {entry.autor && (
            <span className="entry-list-meta-item">
              <User size={14} aria-hidden="true" />
              <span>{entry.autor}</span>
            </span>
          )}
        </div>
      </div>
      {showArrow && <span className="entry-list-arrow" aria-hidden="true">→</span>}
    </>
  );
}

export function EntryList({ entries = [], onSelectEntry, entryLabel = 'item', listLabel }) {
  return (
    <ul className="entry-list" aria-label={listLabel || `Lista de ${entryLabel}s`}>
      {entries.map((entry) => (
        <li key={entry.id} className="entry-list-item">
          {onSelectEntry ? (
            <button
              type="button"
              className="entry-list-link"
              onClick={() => onSelectEntry(entry.id)}
              aria-label={`Abrir ${entryLabel} ${entry.titulo}`}
            >
              <EntrySummary entry={entry} showArrow />
            </button>
          ) : (
            <div className="entry-list-link entry-list-static">
              <EntrySummary entry={entry} />
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}

export default EntryList;
