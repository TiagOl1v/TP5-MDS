# Spec-Driven vs Vibe Coding: o método importa?

**Relatório comparativo** — Metodologias de Desenvolvimento de Software

Equipa: _nomes e números_ · ID da equipa: _…_ · Data: _…_

---

## Resumo

_(Escrever no fim: 150–200 palavras com a pergunta, o método, os principais resultados e a conclusão.)_

## 1. Introdução

- Contexto: agentes de IA para programação e a prática de _vibe coding_.
- Spec-Driven Development (SDD) como alternativa disciplinada.
- Questão central e objetivo do trabalho.

## 2. Enquadramento teórico

- Vibe coding: definição e características.
- Spec-Driven Development: princípios e fluxo (constitution → specify → plan → tasks → implement).
- Ferramenta escolhida (_Spec Kit / OpenSpec / BMAD_) e porquê.
- AI-Driven Development Life Cycle (AI-DLC) da AWS.
- Ligação a metodologias tradicionais e ágeis estudadas na UC.

## 3. Método

### 3.1 Desenho experimental

- Experiência _crossover_: cada método aplicado a uma tarefa diferente.
- Atribuição da equipa: Tarefa A em _…_, Tarefa B em _…_.
- Ordem de execução e justificação.

### 3.2 Variáveis controladas

| Variável | Valor |
|----------|-------|
| Agente / LLM | |
| Stack | HTML + CSS + JavaScript |
| Timebox por tarefa | |
| Membros da equipa | os mesmos nas duas tarefas |

### 3.3 Recolha de dados

- Métricas recolhidas (tempo, prompts, retrabalho, defeitos, esforço/frustração) e como foram registadas.
- Evidências: logs de prompts, commits, screenshots.

## 4. Resultados

### 4.1 Telemetria lado a lado

| Métrica | Vibe Coding (Tarefa _…_) | Spec-Driven (Tarefa _…_) |
|---------|--------------------------|--------------------------|
| Tempo total (min) | | |
| Tempo até à 1.ª versão funcional (min) | | |
| Nº de prompts | | |
| Episódios de retrabalho | | |
| Defeitos encontrados | | |
| Defeitos por corrigir na entrega | | |
| Critérios de aceitação cumpridos | /7 | /7 |
| Nº de commits | | |
| Linhas de código (aprox.) | | |
| Esforço médio (1–5) | | |
| Frustração média (1–5) | | |

_(Incluir gráficos se ajudarem, por exemplo o tempo por fase ou o tempo acumulado.)_

### 4.2 Produtos finais

- URL Netlify, Tarefa A: _…_
- URL Netlify, Tarefa B: _…_
- Screenshots lado a lado.

## 5. Análise comparativa por eixos

Para cada eixo: o que observámos em cada método, a evidência (telemetria, prompts, commits) e a interpretação, com referência à bibliografia.

### 5.1 Controlo e previsibilidade

### 5.2 Retrabalho e retrocessos

### 5.3 Qualidade e defeitos

### 5.4 Valor da especificação

_A escrita da spec antes de implementar ajudou ou atrasou?_

### 5.5 Legibilidade e manutenibilidade do código

### 5.6 Coordenação da equipa

### 5.7 Confiança no output da IA

### 5.8 Velocidade / tempo até concluir

### 5.9 Síntese

| Eixo | Vantagem | Observação-chave |
|------|----------|------------------|
| Controlo e previsibilidade | | |
| Retrabalho | | |
| Qualidade e defeitos | | |
| Valor da especificação | | |
| Legibilidade e manutenibilidade | | |
| Coordenação da equipa | | |
| Confiança na IA | | |
| Velocidade | | |

## 6. Ameaças à validade

### 6.1 Efeito de ordem / aprendizagem

_A segunda tarefa beneficiou do que se aprendeu na primeira?_

### 6.2 Tarefas não idênticas

_O Quiz e as Flashcards têm dificuldade realmente comparável?_

### 6.3 Ensaio único

_Um só ensaio por condição: não há significância estatística._

### 6.4 Familiaridade da equipa

_Com o agente, com a ferramenta SDD, com a stack e entre os membros._

### 6.5 Outras ameaças

_Por exemplo: subjetividade das métricas de esforço, variabilidade do LLM, cumprimento do timebox, contagem manual de prompts._

## 7. Conclusão

- Resposta direta à questão central **para a nossa equipa**.
- Em que contextos recomendaríamos cada método.
- Limitações e trabalho futuro.

## Referências

_(Formato APA ou IEEE, de forma consistente. A bibliografia externa é obrigatória: acrescentar artigos e livros além dos links do enunciado.)_

- GitHub. _Spec Kit — Spec-Driven Development toolkit_. https://github.com/github/spec-kit
- OpenSpec. _Open-source spec-driven development framework_. https://openspec.dev/
- BMAD Code Org. _BMAD-Method — Breakthrough Method for Agile AI-Driven Development_. https://github.com/bmad-code-org/BMAD-METHOD
- AWS. _AI-Driven Development Life Cycle (AI-DLC)_. https://aws.amazon.com/blogs/devops/ai-driven-development-life-cycle/
- BCMS. _Spec-Driven Development (SDD): The Definitive 2026 Guide_. https://www.thebcms.com/blog/spec-driven-development/
- MarkTechPost (2026). _9 Best AI Tools for Spec-Driven Development in 2026_. https://www.marktechpost.com/2026/05/08/9-best-ai-tools-for-spec-driven-development-in-2026-kiro-bmad-gsd-and-more-compare/

---

## Anexo A — Avaliação entre pares

Escala: 1 = discordo totalmente … 4 = concordo totalmente.

| Afirmação | Membro 1 | Membro 2 | Membro 3 |
|-----------|----------|----------|----------|
| Comparece regularmente às reuniões do grupo e chega a horas | | | |
| Contribui de forma significativa para as discussões do grupo | | | |
| Cumpre as tarefas do grupo dentro do prazo | | | |
| Prepara trabalho com qualidade | | | |
| Demonstra uma atitude cooperativa e de apoio | | | |
| Contribui significativamente para o sucesso do projeto | | | |
| **Média** | | | |

## Anexo B — Artefactos e evidências

- Ligação para o repositório e para os artefactos da spec.
- Telemetria completa (`docs/telemetria/`).
- Logs de prompts (`docs/prompts/`).
