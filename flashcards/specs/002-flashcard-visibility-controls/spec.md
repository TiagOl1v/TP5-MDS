# Feature Specification: Visibilidade e controlos das cartas

**Feature Branch**: `002-flashcard-visibility-controls`

**Created**: 2026-12-06

**Status**: Draft

**Input**: User description: "Para esta aplicação, é necessário garantir que as cartas devem simular o comportamento do seu equivalente fisico, em que o texto é legivel e só visivel quando esse é o lado à mostra. O botão de baralhar as cartas tem de estar visualmente bloqueado quando não está disponivel."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Ver apenas a face apresentada (Priority: P1)

Como estudante, quero que uma carta revele apenas o texto da face que está voltada para mim, para que a experiência corresponda à utilização de uma carta física e eu possa tentar recordar a resposta.

**Why this priority**: Manter a resposta escondida até virar a carta é essencial para praticar a recuperação da informação.

**Independent Test**: Alternar entre a frente e o verso de uma carta e confirmar que o texto da face apresentada é legível e que o texto da face oposta não fica visível.

**Acceptance Scenarios**:

1. **Given** a frente da carta está apresentada, **When** o estudante lê a carta, **Then** o texto da frente é legível e o texto do verso não é visível.
2. **Given** a frente da carta está apresentada, **When** o estudante vira a carta, **Then** o texto do verso fica legível e o texto da frente deixa de estar visível.
3. **Given** o verso da carta está apresentado, **When** o estudante volta a virar a carta, **Then** o texto da frente fica legível e o texto do verso deixa de estar visível.

---

### User Story 2 - Reconhecer quando baralhar não está disponível (Priority: P2)

Como estudante, quero que o botão de baralhar indique visualmente quando não está disponível, para perceber que a ação não pode alterar a ordem das cartas.

**Why this priority**: Um estado visual claro evita que o estudante confunda uma ação indisponível com um botão avariado.

**Independent Test**: Observar o botão antes de classificar e durante a sessão, incluindo quando só resta uma carta que possa mudar de posição; confirmar que o estado visual corresponde à possibilidade real de alterar a ordem.

**Acceptance Scenarios**:

1. **Given** ainda não foi classificada nenhuma carta e há pelo menos duas cartas no baralho, **When** o estudante consulta o botão de baralhar, **Then** o botão apresenta o seu estado disponível.
2. **Given** já há cartas classificadas e existem pelo menos duas cartas por estudar além da carta atual, **When** o estudante consulta o botão de baralhar, **Then** o botão apresenta o seu estado disponível.
3. **Given** só resta a carta atual e, no máximo, uma outra carta por estudar, **When** o estudante consulta o botão de baralhar, **Then** o botão apresenta um estado visualmente bloqueado e não executa a ação.
4. **Given** a sessão foi concluída, **When** o estudante consulta o resumo, **Then** não é apresentada uma ação de baralhar disponível.

## Edge Cases

- No início da sessão, o conjunto inteiro pode ser baralhado; após a primeira classificação, a carta atual fica fixa e apenas as outras cartas por estudar podem mudar de ordem.
- Após classificar cartas, resta apenas a carta atual e, no máximo, mais uma: o botão deve estar visualmente bloqueado, pois não existe uma ordem diferente possível.
- Quando só resta uma carta por estudar, a sessão mantém-se válida e o botão continua visualmente bloqueado.
- O estudante revela ou esconde uma face: apenas o texto da face atualmente apresentada deve permanecer visível.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: A app MUST apresentar o texto da face atualmente mostrada de forma legível e MUST manter invisível o texto da face oposta.
- **FR-002**: A app MUST atualizar qual face está visível sempre que o estudante vira a carta, garantindo que apenas o lado apresentado mostra o seu texto.
- **FR-003**: A app MUST apresentar o botão de baralhar como disponível quando há pelo menos duas cartas que podem mudar de posição: antes de qualquer classificação, as cartas por estudar; depois de uma classificação, as cartas por estudar além da carta atual.
- **FR-004**: A app MUST apresentar o botão de baralhar com um estado visualmente bloqueado quando menos de duas cartas podem mudar de posição e MUST impedir que a ação seja executada nesse estado.
- **FR-005**: A app MUST deixar de apresentar o botão de baralhar como uma ação disponível quando a sessão está concluída.

### Key Entities

- **Face da carta**: um dos lados da carta de estudo, com texto próprio e um estado visível ou oculto.
- **Disponibilidade de baralhar**: estado da ação de baralhar, determinado por existir ou não mais do que uma carta por estudar cuja ordem possa ser alterada.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Em 100% das alternâncias entre frente e verso testadas, o texto da face apresentada é legível e o texto da face oposta não é visível.
- **SC-002**: Em 100% dos estados testados, o aspeto do botão de baralhar corresponde à possibilidade de alterar a ordem; quando menos de duas cartas podem mudar de posição, a ação não é executada.
- **SC-003**: Após a conclusão da sessão, o resumo não oferece baralhar como uma ação disponível.
- **SC-004**: Pelo menos 90% dos estudantes num teste de utilização identificam corretamente, apenas pelo aspeto do botão, se baralhar está disponível.

## Assumptions

- Baralhar só está disponível quando pelo menos duas cartas podem mudar de posição. Antes da primeira classificação, isso inclui todo o baralho; depois, exclui a carta atual, que permanece fixa.
- O estado visualmente bloqueado deve ser percetível e corresponder a uma ação que não pode ser executada.
- As regras existentes de estudo, classificação e progresso mantêm-se inalteradas; esta funcionalidade trata da apresentação das faces e da indicação de disponibilidade para baralhar.
