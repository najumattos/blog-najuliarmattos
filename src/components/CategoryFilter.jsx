import { useState } from 'react';
import { ListFilter } from 'lucide-react';
import './CategoryFilter.css';

export default function CategoryFilter({ categories = [], selectedCategory = '', onSelectCategory }) {
  const [isOpen, setIsOpen] = useState(false);

  const selectCategory = (category) => {
    onSelectCategory?.(category);
    setIsOpen(false);
  };

  return (
    <section className="category-filter" aria-label="Filtro de categorias">
      <button
        type="button"
        className="category-filter-toggle"
        aria-expanded={isOpen}
        aria-controls="category-filter-options"
        onClick={() => setIsOpen((open) => !open)}
      >
        <ListFilter size={17} aria-hidden="true" />
        <span>{selectedCategory || 'Filtrar por categoria'}</span>
      </button>

      {isOpen && (
        <div className="category-filter-options" id="category-filter-options">
          <button
            type="button"
            className={`category-filter-option${selectedCategory === '' ? ' is-selected' : ''}`}
            aria-pressed={selectedCategory === ''}
            onClick={() => selectCategory('')}
          >
            Todas as categorias
          </button>
          {categories.map((category) => (
            <button
              type="button"
              key={category}
              className={`category-filter-option${selectedCategory === category ? ' is-selected' : ''}`}
              aria-pressed={selectedCategory === category}
              onClick={() => selectCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
