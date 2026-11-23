Este projeto nasceu da necessidade de escalar meu repositório de estudos. O que antes era apenas uma centralização de arquivos tornou-se um desafio de organização e busca. Desenvolvi este site para transformar esse volume de conhecimento em uma experiência de leitura fluida, prática e visualmente organizada.

## Este projeto utiliza as seguintes tecnologias:
* React 19.2.4 - Framework principal;
* React Router DOM 7.14.2 - Roteamento de páginas;
* React Markdown 9.0.1 - Renderização de Markdown.
* Vite 8.0.4 - Build tool e dev server;
* @vitejs/plugin-react 6.0.1 - Suporte React no Vite;
* Copilot e Gemini para produtividade.

## Suporte e Renderização de Markdown
* Mermaid 11.14.0 - Geração de diagramas;
* highlight.js 11.11.1 - Syntax highlighting para código;
* remark-gfm 4.0.1 - Markdown com tabelas e strikethrough;
* remark-footnotes 4.0.1 - Suporte a footnotes em Markdown.

## Funcionalidades

- **Navegação:** aplicação de página única com rotas para artigos, livros, sobre e contato. O menu se adapta a telas menores e pode ser fechado com Escape ou clicando fora dele.
- **Artigos:** exibe os artigos marcados como visíveis em `public/data/posts.json`. Ao selecionar um artigo, carrega o arquivo indicado em `caminhoArquivoMd` e apresenta título, autor, data e link do GitHub.
- **Leitura de Markdown:** os artigos aceitam tabelas e recursos GFM, notas de rodapé, destaque de sintaxe em blocos de código e diagramas Mermaid.
- **Livros:** `public/data/livros.json` contém registros associados ao campo `livro`. A página mostra cada nome de livro uma vez; ao selecioná-lo, lista os registros relacionados. Cada registro pode ser aberto para ler seu arquivo Markdown.
- **Visibilidade:** os registros de `posts.json` e `livros.json` usam o campo booleano `exibirNoSite`. Com `true`, aparecem nas listas; com `false`, ficam ocultos.
- **Sobre:** apresenta este README renderizado como Markdown.
- **Contato:** exibe o cabeçalho de currículo e as informações de contato do componente `HeaderCV`.
- **Rolagem:** as páginas de leitura de artigos e arquivos Markdown dos livros oferecem um botão para voltar ao topo.

## [saiba-mais]

[saiba-mais]: https://www.linkedin.com/feed/update/urn:li:activity:7457837142577340416/
