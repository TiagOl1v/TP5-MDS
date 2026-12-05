# Telemetria — Tarefa B (Flashcards de Estudo)

| Campo | Valor |
|-------|-------|
| Método | Spec-Driven Development |
| Agente / LLM | GitHub Copilot (VS Code), modelo Copilot Fusion (Standard); o rodapé das respostas indicou gpt-6-luna |
| Ferramenta SDD (se aplicável) | GitHub Spec Kit (specify-cli 1.4.9.dev0, integração copilot, scripts PowerShell) |
| Ordem (1.ª ou 2.ª tarefa) | 2.ª |
| Membros presentes | Tiago |

## 1. Registo de sessões de trabalho

Preencher **durante** o trabalho, não no fim.

| # | Data | Início | Fim | Duração (min) | Fase / atividade | Nº prompts | Quem | Notas |
|---|------|--------|-----|---------------|------------------|------------|------|-------|
| 1 | 2026-12-05 | 17:50 | 18:21 | 31 | Iteração 1: constitution → specify → plan → tasks → implement | 5 | Tiago | Um prompt por fase, um commit por fase. Tempo do agente: constitution 38 s, plan 2 min 08 s, implement 6 min 52 s (17 tarefas, validação no browser com Playwright a 320 px). O resto do tempo foi leitura e revisão dos artefactos |
| 2 | | | | | | | | |
| 3 | | | | | | | | |

> Fases sugeridas: Vibe Coding: _prompt inicial, iteração, correção, deploy_.
> Spec-Driven: _constitution, specify, clarify, plan, tasks, implement, correção, deploy_.

## 2. Episódios de retrabalho

Cada vez que algo teve de ser refeito, desfeito ou deitado fora.

| # | Data/hora | O que foi refeito | Causa | Tempo perdido (min) | Prompts gastos |
|---|-----------|-------------------|-------|---------------------|----------------|
| 1 | | | | | |

## 3. Defeitos encontrados

| # | Data/hora | Descrição | Critério de aceitação afetado | Como foi detetado | Corrigido? (prompts / min) |
|---|-----------|-----------|-------------------------------|-------------------|----------------------------|
| 1 | 2026-12-05 18:19 | Overflow horizontal no ecrã de 320 px | Visualmente apelativo e responsivo | Pelo próprio agente, na tarefa de validação T017 (Playwright no browser do VS Code) | Sim, pelo agente durante o implement (0 prompts extra) |

## 4. Esforço e frustração (1 = muito baixo … 5 = muito alto)

| Membro | Esforço | Frustração | Confiança no output da IA | Comentário |
|--------|---------|------------|---------------------------|------------|
| | | | | |
| | | | | |
| | | | | |

## 5. Resumo final

| Métrica | Valor |
|---------|-------|
| Tempo total (min) | |
| Nº total de prompts | |
| Nº de episódios de retrabalho | |
| Nº de defeitos encontrados | |
| Nº de defeitos por corrigir na entrega | |
| Critérios de aceitação cumpridos (x/7) | |
| Nº de commits | |
| Linhas de código (aprox.) | |
| Esforço médio (1–5) | |
| Frustração média (1–5) | |
