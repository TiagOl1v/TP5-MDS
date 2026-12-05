# Flashcards de Estudo

Uma app simples para estudar com cartas, construída com HTML, CSS e JavaScript
puros. O baralho de exemplo fica em `cards.json`; não há frameworks, dependências
de runtime nem passo de build.

## Funcionalidades

- Pelo menos oito cartas com frente e verso.
- Revelar a resposta e classificar cada carta como "Sei" ou "Rever".
- Baralhar antes ou durante a sessão sem perder respostas já registadas.
- Acompanhar o progresso, consultar o resumo e recomeçar.
- Usar a app em computador ou telemóvel, incluindo por teclado.

## Executar localmente

É necessário servir os ficheiros por HTTP para o browser poder carregar
`cards.json`. Com Python 3 instalado, abre um terminal nesta pasta e executa:

```powershell
python -m http.server 8000
```

Depois abre `http://localhost:8000`. Não abras `index.html` diretamente por
`file://`, porque o browser pode bloquear o carregamento do JSON.

## Validar

Segue os cenários repetíveis em
[specs/001-study-flashcards/quickstart.md](specs/001-study-flashcards/quickstart.md).
O site é estático e a configuração existente do Netlify publica esta pasta sem
um comando de build.
