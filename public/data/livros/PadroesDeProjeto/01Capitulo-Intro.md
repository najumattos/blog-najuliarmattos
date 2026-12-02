# Capítulo 1 — Introdução
**Padrões de projeto são soluções reutilizáveis** para problemas recorrentes no projeto de software orientado a objetos. Um padrão não é um trecho de código pronto nem uma receita que se aplica mecanicamente: é uma descrição de uma solução, de seu contexto e das consequências de adotá-la. Seu uso ajuda desenvolvedores a comunicar decisões de projeto com termos compartilhados e a aproveitar experiências que já foram refinadas em diferentes sistemas.

## O que caracteriza um padrão

Um padrão descreve quatro elementos centrais:
- **NOME** - Que permite referenciar a solução;
- **PROBLEMA** - Incluindo o contexto em que aparece;
- **SOLUÇÃO** - Que organiza responsabilidades e relações entre objetos;
-  **CONSEQUÊNCIAS** - Os resultados e compromissos envolvidos.
A solução deve ser suficientemente geral para ser adaptada, sem perder a ligação com o problema que procura resolver. Os padrões podem colaborar dentro de uma arquitetura.

## Como descrever e organizar padrões

**Para que possam ser compreendidos e comparados, os padrões são descritos por uma estrutura comum**. Ela inclui: 
- Nome e classificação;
- Intenção;
- Motivação;
- Contexto de aplicação;
- Estrutura;
- Participantes;
- Colaborações;
- Consequências;
- Orientações de implementação;
- Exemplos de código;
- Usos conhecido;
- Relações com outros padrões.
Essa organização ajuda a entender tanto o funcionamento da solução quanto quando ela é adequada.

## Objetos, responsabilidades e reutilização

Projetar um sistema envolve decidir quais objetos existem, quais responsabilidades possuem, como se relacionam e como suas interfaces serão definidas. **A decomposição não deve considerar apenas os objetos do domínio: objetos menores e especializados podem encapsular decisões de implementação e tornar o sistema mais flexível**. Também é importante especificar **interfaces claras, pois elas definem como os objetos colaboram sem expor detalhes internos.**

A **herança de classe** permite reutilizar e especializar implementações, mas cria dependências entre a subclasse e a classe-base. A **composição** combina objetos por meio de suas interfaces e, junto com a **delegação**, permite alterar relações e comportamentos com maior flexibilidade durante a execução. Por isso, é recomendável favorecer a composição de objetos quando ela expressar melhor o projeto, e programar para interfaces, não para implementações concretas. Tipos parametrizados também permitem reutilizar estruturas e operações com diferentes tipos de dados.

Esses mecanismos têm custos e benefícios: herança pode ser simples, mas tende a fixar decisões; composição requer mais objetos e delegação, mas facilita variar participantes e responsabilidades. A escolha depende do problema e das mudanças que o sistema precisa acomodar.

## Projetar para mudanças

Uma motivação importante para usar padrões é reduzir o custo de mudanças previsíveis. Entre as situações destacadas estão:
- Criação de objetos;
- Dependência de operações específicas;
- Dependências de plataforma;
- Dependências de representações ou algoritmos;
- Acoplamento entre objetos e a extensão de funcionalidades.
Se essas decisões ficam espalhadas pelo sistema, uma alteração pode exigir mudanças em muitos pontos.

O projeto pode isolar os aspectos que variam:
- Encapsular a criação de objetos;
- Depender de abstrações;
- Separar algoritmos intercambiáveis;
- Reduzir o acoplamento entre colaboradores;
- Permitir extensões sem modificar diretamente o código existente.
Padrões oferecem formas conhecidas de estruturar essas soluções, mas sua aplicação deve responder a uma necessidade concreta; **abstrações desnecessárias também aumentam a complexidade.***

## Seleção e aplicação

Para selecionar um padrão, é preciso compreender o problema de projeto, identificar o que varia e considerar como os padrões relacionados se distinguem e colaboram. **O catálogo pode ser consultado pela intenção, pela organização por propósito e escopo ou pelas relações entre padrões.** Depois da escolha, **o padrão deve ser adaptado ao contexto**: seus participantes, nomes e responsabilidades precisam fazer sentido no sistema real.
A familiaridade com padrões ajuda a reconhecer problemas recorrentes, comunicar soluções com precisão e produzir projetos mais flexíveis, compreensíveis e reutilizáveis.

O catálogo do livro organiza os padrões por **propósito** — de criação, estruturais e comportamentais — e por **escopo** — de classe ou de objeto. Padrões de criação tratam da instanciação; os estruturais, da composição de classes e objetos; os comportamentais, da distribuição de responsabilidades e da comunicação. Os padrões de classe usam principalmente herança e são definidos em tempo de compilação; os de objeto usam composição e delegação, permitindo relações mais flexíveis em tempo de execução.
