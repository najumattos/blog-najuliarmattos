# Capítulo 3 — Padrões de criação

Os padrões de criação abstraem a instanciação para que o sistema dependa menos das classes concretas e da forma específica de construir objetos. **Padrões de criação de classe usam herança para variar a classe instanciada; padrões de criação de objeto delegam a criação a outro objeto**.

**Eles se tornam especialmente úteis conforme o sistema passa a combinar objetos para formar comportamentos mais complexos**, em vez de depender de um conjunto fixo de comportamentos herdados. **Em comum, esses padrões encapsulam quais classes concretas são usadas e escondem como suas instâncias são criadas e compostas.** Com isso, **dão flexibilidade sobre o que é criado, quem cria, como e quando;** a configuração pode ocorrer em tempo de compilação ou durante a execução.


## Segundo o livro, são cinco padrões de criação:

- Abstract Factory (Fábrica Abstrata)
- Builder (Construtor)
- Factory Method (Método de Fabricação)
- Prototype (Protótipo)
- Singleton (Instância Única)

Os padrões de criação podem se complementar ou competir entre si. Por isso, é recomendável estudá-los juntos, comparando suas semelhanças e diferenças por meio de um exemplo comum: o livro trás a construção de um labirinto para um jogo.

## Exemplo do labirinto

![Diagrama do labirinto](img/diagramaLab.png)

O exemplo representa um labirinto como salas, paredes e portas. Cada sala conhece os elementos vizinhos; `MapSite` é a classe abstrata comum desses componentes, `Maze` reúne as salas e `MazeGame` constrói o labirinto.

Uma construção direta pode criar duas salas, uma porta e conectar os componentes, mas deixa o layout codificado rigidamente no método de criação. Alterar o tipo ou a disposição dos componentes exige modificar ou reimplementar esse método, o que dificulta a reutilização e pode introduzir erros. O capítulo usa esse problema para mostrar como os padrões de criação tornam a construção mais flexível, facilitando a variação das classes dos componentes.
