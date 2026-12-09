# Research: Visibilidade e controlos das cartas

## Decision 1: Manter a face visível alinhada com a apresentação visual e acessível

**Decision**: A apresentação deve expor visualmente apenas a face escolhida pela
sessão e manter a face oposta oculta. O estado anunciado às tecnologias de apoio
deve acompanhar a mesma face ativa, sem esconder o conteúdo da face atualmente
apresentada.

**Rationale**: O projeto já mantém um estado frente/verso e atualiza o atributo
`aria-hidden` das faces. A propriedade CSS `backface-visibility` destina-se a
ocultar a face de um elemento quando está virada para longe do utilizador. O
atributo HTML `hidden` não é apropriado como substituição indiscriminada para
uma face visualmente virada, pois também a oculta de leitores de ecrã.

**Alternatives considered**:

- Mostrar simultaneamente os textos da frente e do verso: rejeitado porque
  impede a recuperação da resposta antes de virar a carta.
- Ocultar a face inativa em todos os modos de apresentação sem acompanhar o
  estado da carta: rejeitado porque pode ocultar informação inconsistente ou
  também necessária para tecnologias de apoio.

**Sources**:

- [MDN: `backface-visibility`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/backface-visibility)
- [MDN: atributo global `hidden`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/hidden)
- Estado existente: `StudySession.visibleSide` e atualização de `aria-hidden` em
  `app.js`.

## Decision 2: Usar o estado nativo de botão desativado para indisponibilidade

**Decision**: O controlo de baralhar deve estar desativado quando menos de duas
cartas podem mudar de posição, com uma apresentação visual específica para esse
estado. Antes da primeira classificação, o baralho inteiro pode ser reordenado;
depois, a carta atual fica fixa e só as outras cartas por estudar fazem parte do
conjunto baralhável. A disponibilidade é derivada da sessão, não é um novo
estado persistido.

**Rationale**: Um botão HTML desativado impede a interação do utilizador e
permite selecionar o estado correspondente com `:disabled` em CSS. Isto mantém
a interação e a aparência coerentes, usando o padrão nativo já aplicado aos
botões de classificação. Isto também evita apresentar como disponível um
baralhamento que manteria necessariamente a mesma ordem, por exemplo quando há
uma carta atual e apenas mais uma carta por estudar. No resumo, o painel de
estudo deixa de estar disponível.

**Alternatives considered**:

- Manter o botão ativo e ignorar a ação no código: rejeitado porque aparenta
  permitir uma ação que não tem efeito.
- Usar apenas uma classe visual sem desativar a interação: rejeitado porque o
  aspeto e o comportamento poderiam divergir.
- Acrescentar uma biblioteca de componentes: rejeitado porque o botão nativo e
  os estilos existentes são suficientes.

**Sources**:

- [MDN: atributo `disabled`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/disabled)
- [W3C: WCAG 2.2, Non-text Contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)
- Padrão existente: botões de classificação desativados antes de revelar o
  verso, em `index.html` e `app.js`.

## Decision 3: Validar com cenários manuais no browser, sem adicionar tooling

**Decision**: Verificar os estados de face e de baralhar através de passos
repetíveis no browser, incluindo utilização por teclado e um viewport estreito.
Executar a app através do servidor HTTP local documentado pelo projeto.

**Rationale**: A aplicação não tem runner de testes nem passo de build. A
constituição permite verificações reproduzíveis no browser e proíbe dependências
novas sem necessidade aprovada. O projeto já documenta um servidor estático
local e cenários de validação.

**Alternatives considered**:

- Adicionar um framework de testes ou automação de browser: rejeitado por
  acrescentar dependências e setup fora do âmbito desta alteração.
- Validar apenas por inspeção do código: rejeitado porque não confirma a
  legibilidade visual, o estado desativado nem o layout real.

**Sources**:

- `README.md`, secções "Executar localmente" e "Validar".
- `specs/001-study-flashcards/quickstart.md`, procedimento de validação por
  browser e viewport de 320 px.

## Open Questions

Não há questões técnicas por resolver que impeçam o planeamento.
