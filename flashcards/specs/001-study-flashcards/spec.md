# Feature Specification: Flashcards de Estudo

**Feature Branch**: `001-study-flashcards`

**Created**: 2026-12-05

**Status**: Draft

**Input**: User description: "Faz-me uma app de flashcards de estudo. Mete algumas cartas (pelo menos 8), cada uma com frente e verso. Mostra uma carta de cada vez e, ao clicar, a carta vira. Posso marcar cada carta como "sei" ou "rever" e baralhar o baralho. Quero um indicador de progresso e, no fim, um resumo de quantas sei e quantas tenho de rever, com um botão para recomeçar."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Estudar e classificar cartas (Priority: P1)

Como estudante, quero revelar uma carta e classificá-la como "sei" ou "rever", para praticar a recuperação da informação e acompanhar cada resposta.

**Why this priority**: Revelar e classificar cartas é o propósito central da app e permite uma sessão de estudo completa.

**Independent Test**: Percorrer um baralho de pelo menos oito cartas, revelar cada resposta e escolher uma classificação por carta; confirmar que cada escolha fica registada e conduz à próxima carta por classificar.

**Acceptance Scenarios**:

1. **Given** uma sessão iniciada com uma carta por mostrar, **When** o estudante clica na carta, **Then** a resposta é revelada e um novo clique volta a mostrar a frente.
2. **Given** a resposta da carta está revelada, **When** o estudante escolhe "sei" ou "rever", **Then** a classificação fica registada e a próxima carta por classificar é apresentada.
3. **Given** a frente da carta está visível, **When** o estudante tenta classificá-la, **Then** a classificação não é aceite até revelar a resposta.
4. **Given** o baralho inicial é apresentado, **When** o estudante começa a sessão, **Then** existem pelo menos oito cartas e cada uma tem frente e verso com conteúdo.
5. **Given** uma carta não tem frente ou verso, **When** o baralho é apresentado, **Then** a carta incompleta não é tratada como válida e o estudante recebe uma indicação compreensível do problema.

---

### User Story 2 - Baralhar as cartas (Priority: P2)

Como estudante, quero baralhar as cartas para variar a ordem de estudo sem perder classificações que já fiz.

**Why this priority**: Variar a sequência permite repetir o estudo sem depender sempre da ordem inicial, mantendo o registo da sessão atual.

**Independent Test**: Baralhar antes de responder e novamente durante uma sessão; confirmar que as cartas por estudar continuam disponíveis uma vez cada e que as classificações já feitas permanecem inalteradas.

**Acceptance Scenarios**:

1. **Given** uma sessão sem cartas classificadas, **When** o estudante baralha o baralho, **Then** as cartas são apresentadas numa nova ordem e nenhuma é removida.
2. **Given** uma sessão com cartas classificadas e cartas por estudar, **When** o estudante baralha, **Then** a carta atual mantém-se visível, as restantes cartas por classificar podem mudar de ordem e as classificações existentes mantêm-se.

---

### User Story 3 - Acompanhar e concluir uma sessão (Priority: P1)

Como estudante, quero ver o meu progresso e um resumo final, para saber quantas cartas sei e quantas devo rever e poder iniciar outra sessão.

**Why this priority**: O progresso orienta a sessão e o resumo fornece o resultado que o estudante procura.

**Independent Test**: Classificar todas as cartas com uma combinação conhecida de "sei" e "rever"; verificar o progresso durante a sessão, os totais no fim e o reinício.

**Acceptance Scenarios**:

1. **Given** uma sessão em curso, **When** uma carta é classificada, **Then** o progresso indica quantas cartas foram concluídas em relação ao total.
2. **Given** todas as cartas foram classificadas, **When** a última escolha é registada, **Then** a sessão termina e o resumo apresenta os totais de "sei" e "rever", cuja soma corresponde ao número de cartas.
3. **Given** o resumo final está visível, **When** o estudante escolhe recomeçar, **Then** as classificações e o progresso são reiniciados e a primeira carta volta a ser apresentada.
4. **Given** o estudante usa um ecrã com 320 px de largura, **When** revela, classifica, baralha ou recomeça, **Then** consegue usar todas as ações sem deslocamento horizontal.
5. **Given** o estudante clica ou toca numa ação, **When** a ação é aceite, **Then** a interface apresenta o resultado em até um segundo.

### Edge Cases

- O baralho contém exatamente oito cartas: todas devem poder ser estudadas e o progresso deve terminar em 8/8.
- A última carta é classificada: deve aparecer o resumo em vez de uma carta vazia ou de um estado sem saída.
- O estudante baralha quando só resta uma carta por classificar: a sessão e a classificação atual não devem mudar.
- O estudante recomeça após uma sessão concluída: o resumo anterior não deve contaminar os novos totais.
- A frente ou o verso de uma carta não tem conteúdo: a carta não pode ser apresentada como válida para estudo e deve existir uma indicação compreensível de que o baralho tem um problema.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: A app MUST disponibilizar pelo menos oito cartas de estudo, cada uma com conteúdo distinto na frente e no verso.
- **FR-002**: A app MUST apresentar uma única carta de cada vez e permitir alternar entre frente e verso através de um clique ou toque na carta.
- **FR-003**: A app MUST permitir classificar uma carta revelada como "sei" ou "rever".
- **FR-004**: A app MUST registar uma classificação por carta e, depois da escolha, apresentar a próxima carta por classificar sem repetir cartas já concluídas.
- **FR-005**: A app MUST impedir a classificação antes de a resposta ser revelada e MUST indicar claramente as escolhas disponíveis.
- **FR-006**: A app MUST permitir baralhar antes de qualquer classificação; durante a sessão, MUST manter a carta atual e as classificações já registadas, variando a ordem das restantes cartas por classificar.
- **FR-007**: A app MUST apresentar o progresso como número de cartas classificadas em relação ao total, atualizando-o após cada escolha.
- **FR-008**: Depois de todas as cartas serem classificadas, a app MUST apresentar os totais de cartas "sei" e "rever"; a soma dos totais MUST ser igual ao número total de cartas.
- **FR-009**: A app MUST permitir recomeçar depois do resumo, removendo classificações da sessão anterior, reiniciando o progresso e voltando à primeira carta na ordem inicial.
- **FR-010**: As ações de revelar, classificar, baralhar e recomeçar MUST ser utilizáveis em ecrãs móveis sem exigir deslocamento horizontal.
- **FR-011**: Se uma carta não tiver frente ou verso, a app MUST comunicar que há conteúdo inválido em vez de apresentar silenciosamente uma carta incompleta.

### Key Entities

- **Carta**: unidade de estudo com uma frente, um verso e uma classificação que pode estar por responder, "sei" ou "rever".
- **Sessão de estudo**: conjunto ordenado de cartas estudadas, com o progresso atual e as classificações feitas até ao fim ou reinício.
- **Resumo da sessão**: contagem de cartas classificadas como "sei" e "rever" no fim da sessão.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: O baralho inicial contém pelo menos oito cartas e 100% das cartas têm frente e verso com conteúdo não vazio.
- **SC-002**: Numa sessão completa, cada carta é apresentada e classificada exatamente uma vez antes de surgir o resumo.
- **SC-003**: Em cada sessão concluída, a soma dos totais "sei" e "rever" é igual ao tamanho do baralho e corresponde às escolhas feitas.
- **SC-004**: O progresso apresenta o total correto após cada classificação e chega a 100% quando a última carta é concluída.
- **SC-005**: A 320 px de largura de ecrã, todas as ações essenciais permanecem acessíveis sem deslocamento horizontal.
- **SC-006**: Após cada clique ou toque numa ação, a interface apresenta o resultado dessa ação em até um segundo.
- **SC-007**: Depois de recomeçar, o progresso é 0%, nenhuma carta tem classificação e a primeira carta da ordem inicial está visível.

## Assumptions

- A app destina-se a uma pessoa a estudar numa sessão individual, sem contas ou colaboração.
- O conteúdo inicial será um conjunto pequeno de cartas de exemplo, em português, sobre um tema geral; o utilizador não especificou uma disciplina.
- As classificações duram apenas durante a sessão atual e não precisam de ser guardadas após fechar ou atualizar a app.
- Recomeçar repõe a ordem original do baralho; baralhar durante uma sessão altera apenas a ordem das cartas ainda por classificar, mantendo a carta atual e as classificações existentes.
- A experiência deve funcionar em ecrãs móveis e de computador; a utilização em ecrãs móveis é um requisito de aceitação.
- Não são necessários serviços externos para os fluxos descritos.
