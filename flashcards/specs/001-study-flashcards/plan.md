# Implementation Plan: Flashcards de Estudo

**Branch**: `001-study-flashcards` | **Date**: 2026-12-05 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `specs/001-study-flashcards/spec.md`

## Summary

Criar uma aplicação web estática de estudo com pelo menos oito flashcards
fornecidos num ficheiro JSON. O utilizador revela cada resposta, regista "sei"
ou "rever", acompanha o progresso, pode baralhar cartas por estudar e termina
com um resumo e a opção de recomeçar. A implementação usa HTML, CSS e JavaScript
nativo, sem frameworks, serviços externos ou persistência entre sessões.

## Technical Context

**Language/Version**: HTML, CSS e JavaScript nativos suportados pelos browsers atuais

**Primary Dependencies**: Nenhuma; sem frameworks ou bibliotecas de runtime

**Storage**: `cards.json` para o conteúdo; progresso mantido apenas durante a sessão

**Testing**: Cenários de validação repetíveis no browser, incluindo fluxo completo,
dados inválidos, ecrã móvel de 320 px e tempo de resposta de ações

**Target Platform**: Browsers atuais em computador e dispositivos móveis; alojamento estático Netlify

**Project Type**: Aplicação web estática de frontend, servida por HTTP

**Performance Goals**: Atualizar a interface em até um segundo após cada ação do utilizador

**Constraints**: Sem backend, frameworks ou serviços externos; pelo menos oito cartas
válidas; layout utilizável a 320 px sem deslocamento horizontal

**Scale/Scope**: Utilizador individual, baralho pequeno de exemplos, uma sessão de estudo por vez

## Constitution Check

| Principle | Result | Evidence |
|-----------|--------|----------|
| I. Native Web Simplicity | PASS | HTML, CSS e JavaScript nativos; nenhuma dependência de runtime. |
| II. JSON as the Content Source | PASS | Cartas separadas da lógica num ficheiro JSON validado. |
| III. Mobile-First, Accessible UX | PASS | Fluxos essenciais em ecrãs móveis, suporte a teclado e legibilidade. |
| IV. Complete Learning Flow | PASS | Revelar, classificar, baralhar, progresso, resumo e reinício estão especificados. |
| V. Verifiable Quality | PASS | Cenários repetíveis cobrem o fluxo, dados inválidos e viewport móvel. |

**Gate before research**: PASS. A abordagem respeita a constituição; não há
violações que exijam exceção ou alteração de governação.

**Gate after design**: PASS. O modelo mantém o conteúdo JSON separado, a sessão
é transitória e as interações são verificáveis por cenários de browser. Não
foram introduzidos frameworks, serviços ou dependências.

## Project Structure

### Documentation (this feature)

```text
specs/001-study-flashcards/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   ├── card-data.md
│   └── study-interactions.md
└── tasks.md
```

### Source Code (repository root)

```text
index.html
styles.css
app.js
cards.json
README.md
netlify.toml
```

**Structure Decision**: A aplicação é pequena e exclusivamente client-side.
Os quatro ficheiros de aplicação ficam na raiz já publicada pelo Netlify; não
se cria uma estrutura `src/`, backend, build ou diretório de testes adicional.
As validações serão documentadas como passos reproduzíveis no browser.
