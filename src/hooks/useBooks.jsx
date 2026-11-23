import { useMemo } from 'react';
import { useRemoteResource } from './useRemoteResource';

const EMPTY_RECORDS = [];

export function useBooks() {
  const { data, loading, error } = useRemoteResource(
    '/data/livros.json',
    'json',
    'Erro ao carregar livros',
  );
  const records = Array.isArray(data) ? data : EMPTY_RECORDS;

  const visibleRecords = useMemo(
    () => records.filter((record) => record.exibirNoSite === true),
    [records],
  );

  const bookTitles = useMemo(
    () => [...new Set(visibleRecords.map((record) => record.livro).filter(Boolean))]
      .sort((first, second) => first.localeCompare(second, 'pt-BR')),
    [visibleRecords],
  );

  return { records: visibleRecords, bookTitles, loading, error };
}
