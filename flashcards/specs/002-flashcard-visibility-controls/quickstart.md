# Quickstart: Visibilidade e controlos das cartas

## Pré-requisitos

- Firefox e Chrome atuais para computador ou dispositivo móvel.
- Python 3 para servir localmente os ficheiros estáticos. Não são necessários
  pacotes do projeto nem um passo de build.

## Executar localmente

Na raiz do projeto, inicia o servidor HTTP:

```powershell
python -m http.server 8000
```

Abre `http://localhost:8000`. Não abras `index.html` diretamente por `file://`,
porque o browser pode bloquear o carregamento de `cards.json`. Para parar o
servidor, usa Ctrl+C.

## Validar a funcionalidade

1. No Firefox e no Chrome, com uma carta apresentada, confirma que o texto da
   face visível é legível e que o texto do outro lado não transparece.
2. Em ambos os browsers, ativa a carta por rato ou toque para revelar o verso e
   volta à frente. Confirma em ambos os lados que apenas o texto da face
   apresentada fica visível.
3. Em ambos os browsers, repete a alternância por teclado. Confirma que a face
   ativa corresponde ao lado anunciado pelas tecnologias de apoio.
4. No início da sessão, confirma que o botão de baralhar está disponível e
   pode ser ativado.
5. Classifica cartas até restarem três por estudar, incluindo a carta atual.
   Confirma que o botão continua disponível porque há duas outras cartas que
   podem ser reordenadas.
6. Classifica mais uma carta, deixando duas por estudar: a carta atual e mais
   uma. Confirma que o botão passa a visualmente desativado, pois não pode
   alterar a ordem.
7. Com o botão desativado, confirma que um clique não executa a ação e que
   premir Tab não lhe dá foco; a carta atual não muda.
8. Classifica as duas últimas cartas. Confirma que aparece o resumo e que não é
   apresentada uma ação de baralhar disponível.
9. Recomeça a sessão. Confirma que o progresso volta a zero, a primeira carta
   aparece e o botão volta ao estado disponível.
10. A 320 px de largura, confirma que o texto das cartas permanece legível e
    que as ações essenciais podem ser usadas sem deslocamento horizontal.
11. Confirma em ambos os browsers que cada alteração aceite de face ou
    disponibilidade é refletida em até um segundo.

## Publicação estática

A configuração atual do Netlify publica a raiz do projeto sem comando de build.
Valida os mesmos cenários no endereço publicado, incluindo o carregamento do
baralho e o viewport móvel.
