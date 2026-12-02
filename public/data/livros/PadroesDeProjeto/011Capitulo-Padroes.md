# Como o livro organiza os 23 padrões de projeto

O catálogo do livro organiza os padrões por **finalidade**, ou seja, pelo tipo de problema de projeto que procuram resolver. São três categorias: **criação**, **estrutural** e **comportamental**. A classificação ajuda a localizar padrões com objetivos próximos; não é uma regra rígida, e padrões de categorias diferentes podem colaborar em uma mesma solução.

O livro também classifica os padrões pelo **escopo**: padrões de classe definem relações principalmente por herança, estabelecidas em tempo de compilação; padrões de objeto organizam relações entre objetos, que podem variar em tempo de execução. A maioria dos padrões do catálogo é de escopo de objeto.

## Padrões de criação — 5

Tratam de como instanciar objetos. Ajudam a reduzir a dependência do sistema em relação a classes concretas e permitem variar famílias, representações ou processos de criação.

- **Abstract Factory (Fábrica Abstrata):** cria famílias de objetos relacionados sem expor suas classes concretas.
- **Builder (Construtor):** separa a construção de um objeto complexo de sua representação, permitindo obter representações diferentes com o mesmo processo.
- **Factory Method (Método de Fabricação):** define uma operação para criar um objeto e deixa subclasses escolherem a classe concreta a instanciar.
- **Prototype (Protótipo):** cria objetos copiando uma instância prototípica, permitindo variar os tipos criados sem depender de classes concretas específicas.
- **Singleton (Instância Única):** garante que uma classe tenha uma única instância e fornece um ponto de acesso a ela.

## Padrões estruturais — 7

Tratam de como compor classes e objetos para formar estruturas maiores. Procuram facilitar o uso conjunto de interfaces, abstrações e implementações, ou controlar a composição e o acesso a objetos.

- **Adapter (Adaptador):** converte uma interface em outra esperada pelos clientes, permitindo colaborar a classes que seriam incompatíveis.
- **Bridge (Ponte):** separa uma abstração de sua implementação para que ambas possam variar independentemente.
- **Composite (Composto):** organiza objetos em árvores de partes e todos e permite tratar objetos individuais e composições uniformemente.
- **Decorator (Decorador):** acrescenta responsabilidades a um objeto em tempo de execução, como alternativa flexível à criação de subclasses para cada extensão.
- **Facade (Fachada):** oferece uma interface unificada e mais simples para usar um conjunto de interfaces de um subsistema.
- **Flyweight (Peso-leve):** compartilha dados entre muitos objetos pequenos para reduzir o custo de memória e permitir seu uso eficiente em grande quantidade.
- **Proxy (Procurador):** coloca um objeto representante no lugar de outro para controlar o acesso a ele.

## Padrões comportamentais — 11

Tratam de como objetos e classes interagem e distribuem responsabilidades. Ajudam a organizar solicitações, comunicação, algoritmos, estados e operações sem concentrar todo o comportamento em poucos objetos.

- **Chain of Responsibility (Cadeia de Responsabilidade):** encaminha uma solicitação por uma cadeia de possíveis responsáveis, reduzindo o acoplamento entre quem solicita e quem atende.
- **Command (Comando):** transforma uma solicitação em objeto, permitindo parametrizar clientes, enfileirar ou registrar solicitações e oferecer operações reversíveis.
- **Interpreter (Interpretador):** representa a gramática de uma linguagem e define como interpretar sentenças dessa linguagem.
- **Iterator (Iterador):** percorre sequencialmente os elementos de uma coleção sem expor sua representação interna.
- **Mediator (Mediador):** centraliza a forma como um grupo de objetos interage, reduzindo referências diretas entre eles.
- **Memento (Lembrança):** captura e guarda o estado interno de um objeto para restaurá-lo depois, preservando seu encapsulamento.
- **Observer (Observador):** estabelece uma dependência de um para muitos: quando um objeto muda, seus dependentes são notificados e atualizados.
- **State (Estado):** permite que o comportamento de um objeto mude conforme seu estado interno, representando estados por objetos distintos.
- **Strategy (Estratégia):** encapsula uma família de algoritmos intercambiáveis, que podem variar sem alterar os clientes que os utilizam.
- **Template Method (Método-gancho):** define a estrutura de um algoritmo e deixa que subclasses redefinam alguns de seus passos.
- **Visitor (Visitante):** representa operações aplicáveis aos elementos de uma estrutura, permitindo acrescentar operações sem alterar as classes desses elementos.

## Usando a classificação

Como ponto de partida, identifique o problema
- Criação de objetos aponta para os padrões de criação;
- Composição e acesso apontam para os estruturais;
- Interação, distribuição de responsabilidades e variação de comportamento apontam para os comportamentais.
Em seguida, compare a intenção e as consequências dos padrões candidatos. O livro ressalta que padrões trazem flexibilidade por meio de estruturas e indireções adicionais; devem ser aplicados quando essa flexibilidade é necessária.
