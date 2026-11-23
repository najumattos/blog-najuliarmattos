import { useRemoteResource } from './useRemoteResource';

export function useBookContent(record) {
  const contentUrl = record?.caminhoArquivoMd
    ? `/${record.caminhoArquivoMd}`
    : null;
  const { data, loading, error } = useRemoteResource(
    contentUrl,
    'text',
    'Erro ao carregar o arquivo',
  );

  return { content: data || '', loading, error };
}
