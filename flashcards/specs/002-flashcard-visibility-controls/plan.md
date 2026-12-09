# Implementation Plan: Visibilidade e controlos das cartas

**Branch**: `002-flashcard-visibility-controls` | **Date**: 2026-12-06 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `specs/002-flashcard-visibility-controls/spec.md`

## Summary

Garantir que só o lado atualmente apresentado da carta revela o seu texto e que
o botão de baralhar comunica e aplica o seu estado de disponibilidade. A
implementação manterá a estrutura web estática existente: o lado visível deriva
do estado da sessão e a disponibilidade para baralhar deriva do número de
cartas por estudar.

## Technical Context

**Language/Version**: HTML, CSS e JavaScript nativos suportados pelos browsers atuais

**Primary Dependencies**: Nenhuma; sem frameworks ou bibliotecas de runtime

**Storage**: `cards.json` mantém o conteúdo; a sessão e a face apresentada são transitórias em memória

**Testing**: Cenários de validação repetíveis no browser; não existe runner de testes automatizados

**Target Platform**: Browsers atuais em computador e dispositivos móveis; alojamento estático Netlify

**Project Type**: Aplicação web estática de frontend, servida por HTTP

**Performance Goals**: Refletir o lado apresentado e a disponibilidade de baralhar em até um segundo após cada ação

**Constraints**: Sem backend, frameworks ou serviços externos; manter acessibilidade por teclado, legibilidade e utilização a 320 px sem deslocamento horizontal

**Scale/Scope**: Utilizador individual, baralho pequeno já carregado e uma sessão de estudo de cada vez

## Constitution Check

| Principle | Result | Evidence |
|-----------|--------|----------|
| I. Native Web Simplicity | PASS | A abordagem reutiliza HTML, CSS e JavaScript nativos, sem novas dependências ou build tooling. |
| II. JSON as the Content Source | PASS | O conteúdo continua em `cards.json`; a mudança limita-se à apresentação e ao estado transitório da sessão. |
| III. Mobile-First, Accessible UX | PASS | A face ativa e o estado do botão devem ser legíveis, operáveis por teclado e verificados num viewport de 320 px. |
| IV. Complete Learning Flow | PASS | A classificação continua intacta; baralhar só fica disponível quando pelo menos duas cartas podem mudar de posição, preservando a carta atual após a primeira classificação. |
| V. Verifiable Quality | PASS | O quickstart verifica faces, disponibilidade, bloqueio, conclusão, reinício e layout móvel através de cenários repetíveis. |

**Gate before research**: PASS. A alteração cabe na aplicação estática existente e não exige exceções à constituição.

**Gate after design**: PASS. O modelo usa estados derivados, preserva a fonte JSON e a semântica acessível existente; não introduz frameworks, serviços ou dependências.

## Project Structure

### Documentation (this feature)

```text
specs/002-flashcard-visibility-controls/
├── spec.md
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
└── contracts/
    └── study-interactions.md
```

### Source Code (project root)

```text
index.html
styles.css
app.js
cards.json
README.md
```

**Structure Decision**: Manter a implementação nos ficheiros existentes da
aplicação estática. Não criar `src/`, backend, diretório de testes ou passo de
build; os cenários manuais ficam documentados em `quickstart.md`.
