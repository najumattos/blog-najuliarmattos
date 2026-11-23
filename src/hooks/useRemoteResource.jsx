import { useEffect, useState } from 'react';

export function useRemoteResource(url, responseType, errorMessage) {
  const [resource, setResource] = useState({
    data: null,
    error: null,
    loading: Boolean(url),
    url: null,
  });

  useEffect(() => {
    let isActive = true;

    if (!url) {
      setResource({ data: null, error: null, loading: false, url: null });
      return () => { isActive = false; };
    }

    async function loadResource() {
      try {
        const response = await fetch(url);
        if (!response.ok) throw new Error(errorMessage);

        const data = await response[responseType]();
        if (isActive) setResource({ data, error: null, loading: false, url });
      } catch (fetchError) {
        if (isActive) {
          setResource({
            data: null,
            error: fetchError instanceof Error ? fetchError.message : 'Erro desconhecido',
            loading: false,
            url,
          });
        }
      }
    }

    setResource((current) => ({ ...current, error: null, loading: true }));
    loadResource();

    return () => { isActive = false; };
  }, [url, responseType, errorMessage]);

  const isCurrentResource = resource.url === url;

  return {
    data: isCurrentResource ? resource.data : null,
    error: isCurrentResource ? resource.error : null,
    loading: Boolean(url) && (!isCurrentResource || resource.loading),
  };
}
