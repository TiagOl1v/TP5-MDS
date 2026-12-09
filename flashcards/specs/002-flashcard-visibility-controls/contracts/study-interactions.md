# Study Interaction Contract: Visibilidade e controlo de baralhar

## Apresentação da carta

- Apresentar uma única face de cada vez; o texto da face oposta não fica visível.
- A face apresentada mantém texto legível em computador e em ecrãs móveis.
- Ativar a carta por rato, toque ou teclado alterna a face apresentada.
- A face que não está apresentada não deve ser anunciada como conteúdo ativo por
  tecnologias de apoio; a face apresentada permanece disponível.

## Disponibilidade de baralhar

- Antes de qualquer classificação, se pelo menos duas cartas podem ser
  reordenadas, apresentar o botão como disponível e permitir a sua ativação.
- Depois de uma classificação, manter a carta atual fixa e permitir baralhar
  apenas quando pelo menos duas outras cartas por estudar podem mudar de
  posição.
- Quando menos de duas cartas podem mudar de posição, apresentar o botão como
  visualmente desativado e impedir a ativação.
- Atualizar o estado do botão quando muda a quantidade de cartas que podem ser
  reordenadas, sem alterar a carta atual.
- Quando a sessão termina, apresentar o resumo sem uma ação de baralhar
  disponível.
- O estado visual de indisponibilidade deve ser distinguível do estado
  disponível e deve corresponder ao comportamento real do botão.

## Acessibilidade e compatibilidade

- As ações mantêm-se operáveis por teclado e por toque quando disponíveis.
- A aparência das faces e do botão mantém conteúdo legível, foco visível e
  comportamento utilizável a 320 px de largura sem deslocamento horizontal.
- As alterações de face e disponibilidade são refletidas em até um segundo.
