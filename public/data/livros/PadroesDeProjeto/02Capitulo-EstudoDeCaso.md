# Capítulo 2 — Um estudo de caso: projetando um editor de documentos

O capítulo apresenta o projeto do Lexi, um editor de documentos WYSIWYG que combina texto e gráficos e oferece recursos de edição e formatação. O estudo mostra como padrões de projeto podem resolver problemas concretos de arquitetura. **Em vez de tratar o editor como um bloco único, o projeto separa estrutura, algoritmos, criação de componentes, acesso às plataformas, comandos do usuário e análises do conteúdo.**

O capítulo percorre sete problemas:
- Representar a estrutura do documento;
- Formatar texto;
- Acrescentar adornos à interface;
- Suportar diferentes estilos de interação;
- Funcionar sobre diferentes sistemas de janelas;
- Oferecer operações do usuário com desfazer e refazer;
- Analisar o texto para ortografia e hifenização.
Para enfrentá-los, combina oito padrões: **Composite, Strategy, Decorator, Abstract Factory, Bridge, Command, Iterator e Visitor**.

## Estrutura do documento: Composite

Um documento precisa preservar sua organização — caracteres e imagens formam linhas, colunas e outras estruturas — e, ao mesmo tempo, permitir que texto e gráficos sejam desenhados, organizados e manipulados de maneira uniforme. **O capítulo modela esses elementos como glifos (*Glyphs*): há glifos simples, como caracteres, e glifos compostos, como linhas e colunas.** Todos compartilham uma interface para operações como desenhar, calcular limites, detectar um clique e, quando aplicável, acessar filhos.

**O padrão `Composite` organiza os glifos em uma árvore recursiva. Assim, um grupo pode conter outros grupos ou elementos simples, e os clientes podem tratar ambos de modo uniforme.** Isso torna possível representar documentos de complexidade variável sem criar mecanismos separados para texto, gráficos e estruturas. A uniformidade tem limites: uma análise ortográfica, por exemplo, faz sentido para caracteres, não para imagens; o projeto precisa permitir operações especializadas sem perder a interface comum.

## Formatação: Strategy

O Lexi precisa dispor o conteúdo em linhas e colunas, mas pode usar algoritmos diferentes para isso — um método simples e rápido ou outro que busque uma composição visual mais refinada. **O capítulo mantém a estrutura do documento em `Composition` e encapsula cada algoritmo em um objeto `Compositor`.**

**O padrão `Strategy` permite trocar o algoritmo de formatação sem alterar a estrutura de glifos nem o código que usa a composição.** Cada compositor percorre os glifos e insere os elementos estruturais necessários conforme sua estratégia de quebra de linha. A separação também facilita acrescentar novos algoritmos de formatação de forma independente.

## Adornos da interface: Decorator

O editor deve poder acrescentar elementos como bordas e barras de rolagem, inclusive em tempo de execução. Criar uma subclasse para cada combinação de adornos produziria uma quantidade difícil de manter. Em vez disso, o capítulo envolve um glifo com outro objeto que tem a mesma interface, delega a ele as operações e acrescenta o comportamento necessário.

**O padrão `Decorator` permite compor esses adornos sem modificar o glifo original ou exigir que os clientes saibam se estão usando um glifo simples ou decorado.** Por exemplo, a composição do documento pode ser envolvida por um objeto de rolagem e, depois, por uma borda. A ordem da composição pode alterar o resultado, o que também permite experimentar diferentes arranjos.

## Diferentes estilos de interação: Abstract Factory

O Lexi deve oferecer widgets — botões, menus e barras de rolagem — no estilo visual e comportamental de diferentes ambientes, como Motif ou Presentation Manager. Instanciar diretamente classes concretas espalharia essas escolhas pelo programa e poderia misturar widgets de estilos diferentes.

**O padrão `Abstract Factory` reúne a criação de uma família de widgets relacionados. Uma fábrica concreta cria os componentes de um estilo; o restante da aplicação depende das interfaces abstratas dos produtos. Para mudar de estilo, seleciona-se outra fábrica, evitando chamadas de criação específicas espalhadas pelo código.**

## Diferentes sistemas de janelas: Bridge

Além do estilo dos widgets, o Lexi precisa lidar com interfaces de programação incompatíveis entre sistemas de janelas. **O capítulo separa a abstração usada pelo editor (`Window`) da implementação ligada ao sistema de janelas (`WindowImp`). As operações de janela delegam à implementação correspondente, e cada plataforma pode oferecer sua versão concreta.**

O padrão **Bridge** mantém essas duas hierarquias independentes. Assim, as abstrações de janela podem evoluir sem incorporar detalhes de cada plataforma, e as implementações podem variar sem obrigar o editor a mudar. Essa separação evita multiplicar subclasses para cada combinação de tipo de janela e sistema de janelas.

## Operações do usuário e desfazer/refazer: Command

As ações do editor — como salvar, alterar fonte, cortar ou colar — podem ser acionadas por menus, botões ou atalhos. Vincular cada ação diretamente a cada tipo de interface criaria muitas dependências e classes. O Lexi precisa também guardar informações suficientes para desfazer e refazer certas alterações.

**O padrão `Command` encapsula cada solicitação em um objeto com uma operação de execução. Menus e outros componentes podem acionar o mesmo comando sem conhecer como ele realiza o trabalho.** Um comando pode armazenar o estado necessário para reverter seus efeitos; uma história de comandos permite percorrer ações anteriores e refazê-las. Nem toda ação precisa ser reversível: o comando pode indicar se sua execução efetivamente pode ser desfeita.

## Percurso e análise do documento: Iterator e Visitor

Para verificar a ortografia e inserir pontos de hifenização, o Lexi precisa percorrer a árvore de glifos. As estruturas podem armazenar seus filhos de maneiras diferentes, e os clientes não devem depender dessas representações internas.

**O padrão `Iterator` oferece uma interface para iniciar e avançar um percurso, consultar o elemento atual e saber quando ele terminou. Ele separa a forma de percorrer a estrutura da forma como ela é armazenada e permite implementar percursos diferentes sem expor os detalhes dos glifos.**

O capítulo também separa o percurso das operações executadas durante ele. Se cada nova análise exigisse acrescentar métodos a todos os glifos, a interface básica cresceria e as classes seriam alteradas repetidamente. **O padrão `Visitor` coloca cada análise em um visitante: um visitante pode verificar a ortografia; outro, calcular pontos de hifenização. Os glifos aceitam o visitante, que executa a operação apropriada para cada tipo. Assim, é possível adicionar análises sem incorporar toda a lógica analítica à estrutura do documento.** Essa escolha é especialmente adequada quando a estrutura de classes muda menos do que as operações realizadas sobre ela.

## O que o estudo demonstra

Os oito padrões resolvem partes distintas do projeto e atuam em conjunto:
- **Composite** representa o documento;
- **Strategy** varia a formatação;
- **Decorator** acrescenta responsabilidades visuais;
- **Abstract Factory** seleciona famílias de widgets;
- **Bridge** separa o editor das implementações de sistemas de janelas;
- **Command** organiza ações e seu histórico;
- **Iterator** controla o percurso;
- **Visitor** acrescenta análises à estrutura.

O caso do Lexi ilustra uma ideia central do livro: **encapsular aquilo que varia em abstrações com responsabilidades claras reduz dependências e facilita mudanças.** Os padrões não são soluções exclusivas para editores; suas técnicas podem ser aplicadas em outros sistemas com problemas semelhantes. Sua adoção deve considerar as necessidades e os custos de cada projeto.
