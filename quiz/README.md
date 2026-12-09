# Quiz relâmpago

Quiz de cultura geral feito com HTML, CSS e JavaScript sem frameworks. Cada ronda tem oito perguntas, com 15 segundos para responder a cada uma. A ordem das perguntas e das opções é aleatória em cada ronda.

## Executar

Como as perguntas são carregadas de `questions.json`, abre a pasta através de um servidor HTTP local (por exemplo, a extensão Live Server do VS Code) ou publica-a num serviço de alojamento estático. Abrir o `index.html` diretamente como ficheiro pode impedir o carregamento do JSON pelo navegador.

## Ficheiros

- `index.html`: estrutura e conteúdo da página.
- `styles.css`: apresentação responsiva e estados visuais do quiz.
- `app.js`: carregamento das perguntas, temporizador, feedback e pontuação.
- `questions.json`: perguntas, opções, índice da resposta certa e explicação.
