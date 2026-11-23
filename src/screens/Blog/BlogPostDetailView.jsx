import { MarkdownDetailView } from '../../components/MarkdownDetailView';

export function BlogPostDetailView({ post, content, loading, error, backPath }) {
  return (
    <MarkdownDetailView
      entry={post}
      content={content}
      loading={loading}
      error={error}
      backPath={backPath}
      notFoundMessage="Post não encontrado"
    />
  );
}
