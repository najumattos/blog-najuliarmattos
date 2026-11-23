import { useCallback, useMemo, useState } from 'react';
import { useRemoteResource } from './useRemoteResource';

const EMPTY_POSTS = [];

export function useBlogPosts() {
  const postsResource = useRemoteResource(
    '/data/posts.json',
    'json',
    'Erro ao carregar posts',
  );
  const [selectedPostId, setSelectedPostId] = useState(null);

  const posts = useMemo(() => {
    if (!Array.isArray(postsResource.data)) return EMPTY_POSTS;

    return [...postsResource.data].sort(
      (first, second) => new Date(second.dataPostagem) - new Date(first.dataPostagem),
    );
  }, [postsResource.data]);

  const selectedPost = posts.find((post) => post.id === selectedPostId) || null;
  const markdownUrl = selectedPost?.caminhoArquivoMd
    ? `/${selectedPost.caminhoArquivoMd}`
    : null;
  const markdownResource = useRemoteResource(
    markdownUrl,
    'text',
    'Erro ao carregar conteúdo do post',
  );

  const selectPost = useCallback((postId) => {
    setSelectedPostId(postId);
  }, []);

  const deselectPost = useCallback(() => {
    setSelectedPostId(null);
  }, []);

  const postNotFound = Boolean(
    selectedPostId && !postsResource.loading && !postsResource.error && !selectedPost,
  );

  return {
    posts,
    selectedPost,
    markdownContent: markdownResource.data || '',
    loading: postsResource.loading || Boolean(selectedPost && markdownResource.loading),
    error: postsResource.error || markdownResource.error || (postNotFound ? 'Post não encontrado' : null),
    selectPost,
    deselectPost,
  };
}
