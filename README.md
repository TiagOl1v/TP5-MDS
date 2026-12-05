# Spec-Driven vs Vibe Coding: does the method matter?

Trabalho Prático — Metodologias de Desenvolvimento de Software (ISEC)

> Questão central: na era dos agentes de IA para programação, o método ainda importa?

## Equipa

| Nº | Nome | Email |
|----|------|-------|
|    |      |       |
|    |      |       |
|    |      |       |

**ID da equipa (tab "Assignment 5"):** _a preencher_ (ímpar / par)

## Atribuição dos métodos

| Tarefa | Pasta | Método | URL Netlify |
|--------|-------|--------|-------------|
| A — Quiz Relâmpago | [`quiz/`](quiz/) | _Vibe Coding / Spec-Driven_ | _a preencher_ |
| B — Flashcards de Estudo | [`flashcards/`](flashcards/) | _Vibe Coding / Spec-Driven_ | _a preencher_ |

- IDs ímpares: Tarefa A em Vibe Coding, Tarefa B em Spec-Driven.
- IDs pares: Tarefa A em Spec-Driven, Tarefa B em Vibe Coding.

## Constantes da experiência

| Variável | Valor |
|----------|-------|
| Agente de IA / LLM (igual nas duas tarefas) | _a preencher_ |
| Ferramenta Spec-Driven | _GitHub Spec Kit / OpenSpec / BMAD-Method_ |
| Stack | HTML + CSS + JavaScript (sem frameworks), dados em JSON |
| Timebox por tarefa | _a preencher_ (ex.: 3 h) |
| Ordem de execução | _1.º: …, 2.º: …_ |

## Estrutura do repositório

```
.
├── quiz/                  # Tarefa A — Quiz Relâmpago (SPA estática)
├── flashcards/            # Tarefa B — Flashcards de Estudo (SPA estática)
└── docs/
    ├── telemetria/        # Registo de tempo, prompts, retrabalho, defeitos, esforço
    ├── prompts/           # Logs das conversas com o agente (uma pasta por tarefa)
    └── relatorio/         # Relatório comparativo
```

Na tarefa Spec-Driven, os artefactos da ferramenta (constitution, spec, plan, tasks) ficam dentro da pasta dessa tarefa e são versionados em commits separados, um por fase.

## Executar localmente

São páginas estáticas. Basta servir a pasta da tarefa, por exemplo:

```bash
cd quiz        # ou flashcards
python -m http.server 8000
```

e abrir `http://localhost:8000`.

## Deploy (Netlify)

Há dois sites no Netlify ligados a este mesmo repositório:

| Site | Base directory | Build command | Publish directory |
|------|----------------|---------------|-------------------|
| Quiz | `quiz` | _(vazio)_ | `.` |
| Flashcards | `flashcards` | _(vazio)_ | `.` |

Cada pasta tem o seu `netlify.toml` com esta configuração.

## Entregáveis

- [ ] Dois produtos publicados no Netlify (dois URLs)
- [ ] Repositório com os artefactos da tarefa Spec-Driven no histórico
- [ ] Telemetria das duas tarefas (`docs/telemetria/`)
- [ ] Relatório comparativo (`docs/relatorio/`)
- [ ] Apresentação (~10 min) com demo lado a lado
