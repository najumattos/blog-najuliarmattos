import { MarkdownDetailView } from '../../components/MarkdownDetailView';

export function BookFileDetailView({ record, content, loading, error, backPath }) {
  return (
    <MarkdownDetailView
      entry={record}
      content={content}
      loading={loading}
      error={error}
      backPath={backPath}
      notFoundMessage="Arquivo não encontrado"
    />
  );
}
