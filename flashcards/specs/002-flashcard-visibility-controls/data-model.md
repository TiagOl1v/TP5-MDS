# Data Model: Visibilidade e controlos das cartas

Esta funcionalidade não acrescenta dados persistentes nem altera o formato do
baralho. O conteúdo continua definido por `cards.json`; a visibilidade e a
disponibilidade são valores transitórios derivados da sessão existente.

## Entity: CardFace

| Field | Type | Rules |
|-------|------|-------|
| `CardFace.side` | `front` ou `back` | Identifica o lado da carta. |
| `CardFace.text` | String | Conteúdo não vazio correspondente ao lado. |
| `CardFace.visible` | Booleano derivado | Verdadeiro apenas para o lado atualmente apresentado. |

## Entity: StudySession view state

| Attribute | Meaning |
|-----------|---------|
| `StudySession.visibleSide` | Lado atual da carta (`front` ou `back`); começa em `front` para cada carta. |
| `StudySession.unansweredCount` | Número de cartas ainda por classificar, incluindo a carta atual. Derivado da ordem de estudo. |
| `StudySession.shuffleableCount` | Antes de qualquer classificação, número total de cartas por estudar; depois, número de cartas por estudar além da carta atual. |
| `StudySession.shuffleAvailable` | Verdadeiro quando pelo menos duas cartas podem mudar de posição; falso quando `shuffleableCount` é inferior a 2 ou a sessão está concluída. |
| `StudySession.complete` | Verdadeiro quando não há carta atual; nesse estado apresenta-se o resumo em vez das ações de estudo. |

## Validation rules and invariants

- A face visível é sempre exatamente uma das faces da carta atual.
- O texto da face oposta não é apresentado enquanto a outra face está selecionada.
- Antes da primeira classificação, todas as cartas por estudar podem ser
  reordenadas; depois, a carta atual permanece fixa e só as restantes podem
  mudar de posição.
- O estado de disponibilidade de baralhar é derivado de `shuffleableCount`; não
  é guardado separadamente.
- Baralhar está disponível se, e só se, `shuffleableCount` é pelo menos 2 e a
  sessão não está concluída.
- Uma sessão concluída não apresenta o controlo de baralhar como uma ação de
  estudo disponível.
- A atualização da apresentação visual e do estado acessível das faces acompanha
  `visibleSide`.

## State transitions

| State | Event | Next state |
|-------|-------|------------|
| Carta com frente visível | Virar | Mesma carta, verso visível; frente oculta. |
| Carta com verso visível | Virar | Mesma carta, frente visível; verso oculto. |
| Sessão com cartas por estudar | Classificar uma carta | Próxima carta por classificar; carta atual fica fixa e disponibilidade é recalculada para as restantes. |
| Sessão com uma carta atual e duas restantes por estudar | Classificar uma carta | Uma carta atual e uma restante; baralhar passa a indisponível por não haver duas posições alteráveis. |
| Sessão sem duas cartas alteráveis | Tentar baralhar | Estado inalterado; ação não executada. |
| Sessão com uma carta por estudar | Classificar a última carta | Sessão concluída; resumo apresentado e ações de estudo indisponíveis. |
| Sessão concluída | Recomeçar | Sessão reiniciada com a ordem original; disponibilidade recalculada a partir do baralho. |
