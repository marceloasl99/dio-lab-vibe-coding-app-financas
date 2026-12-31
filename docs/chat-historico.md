# 💬 Transcript da sessão de Vibe Coding — FinAI

> Registro sanitizado da conversa entre o autor e o agente de IA (Devin) durante o
> desenvolvimento deste projeto, mantido como **exemplo didático do processo de
> Vibe Coding**: como uma ideia vaga virou PRD → conceito → protótipo funcional.
> Nenhum dado sensível (senhas, tokens, dados pessoais) consta neste documento.

**Data:** 31/12/2026 · **Ferramenta:** Devin (agente de engenharia) · **Repositório:**
[marceloasl99/dio-lab-vibe-coding-app-financas](https://github.com/marceloasl99/dio-lab-vibe-coding-app-financas)

---

## 1. Briefing inicial

**Usuário:** *"Estou fazendo um curso e preciso fazer um app de finanças. Aqui estão as
diretrizes: github.com/digitalinnovationone/dio-lab-vibe-coding-app-financas. Mais detalhes
nos arquivos deste diretório."*

**Agente:** leu `desafio.txt` e o README do repositório DIO. Resumiu o desafio: criar o
**conceito** de um app de finanças pessoais com IA usando Vibe Coding (PRD/prompt + interação
com Copilot/Lovable), com entrega via README em fork do repositório — sem obrigatoriedade de
código. Apresentou as 5 funcionalidades-chave do briefing da DIO e perguntou o escopo.

**Usuário:** *"Só o PRD + README"*

**Entrega:** `PRD.md` (contexto, problema, público-alvo, funcionalidades, entregável) e
`README.md` formatado para a entrega (prompt, tabela de interações, conceito, reflexão).

---

## 2. Do conceito ao protótipo

**Usuário:** *"Faça tudo isso e comece a implementar o app"*

**Agente:**
- Verificou ambiente (Node 26, sem `gh` CLI → fork/push orientado ao usuário);
- Scaffold **Vite + React + TypeScript** em `app/`;
- Implementou:
  - `parser.ts` — interpretação de intenções em PT-BR (despesa, receita, meta, resumo,
    dicas, correção, exclusão), com normalização de acentos, valores `45,90`/`1.500` e
    datas relativas;
  - `categories.ts` — 9 categorias com palavras-chave e scoring;
  - `stats.ts` — KPIs, progresso de metas e motor de dicas do "Agente Financeiro";
  - `brain.ts` — respostas do agente por intenção;
  - `store.ts` — estado global + `localStorage`;
  - UI: chat com sugestões + sidebar com dashboard (saldo, categorias, metas, dicas).
- Build e lint verdes; push inicial para o repositório do usuário.

**Bug encontrado e corrigido durante a verificação:** "quero juntar 3000 em 6 meses"
extraía o `6` como valor — o extrator passou a ignorar números seguidos de unidades de tempo.

---

## 3. Identidade visual e GitHub Pages

**Usuário:** *"Quero que fique customizável e com a minha cara… habilitei o GitHub Pages."*

**Agente:**
- Painel **Personalizar**: nome do usuário (agente cumprimenta pelo nome), nome do app e cor
  de destaque (8 presets + color picker), persistido em `localStorage`;
- `vite.config.ts` com `base` para o caminho do repositório + workflow
  `.github/workflows/deploy.yml` (Actions → Pages).

**Usuário:** *"A demo não está abrindo (GitHub Pages), está abrindo o README"*

**Diagnóstico:** Pages configurado como *"Deploy from a branch"* servindo a raiz do repo via
Jekyll — sem `index.html` na raiz, exibia o README. Como a troca para *GitHub Actions* exige
login no GitHub, o agente publicou o build na raiz do repositório (funciona nos dois modos) e
documentou a correção definitiva no README. Site no ar em
`marceloasl99.github.io/dio-lab-vibe-coding-app-financas/`.

---

## 4. PRD enriquecido

**Usuário:** *"Detalhe melhor o PRD e para que serve, peça design universal como bancos Nubank."*

**Entrega:**
- README ganhou explicação do que é PRD e por que é a peça central do Vibe Coding;
- `PRD.md` ganhou seção **"Diretrizes de Experiência (UX) e Design"** (simplicidade estilo
  Nubank, linguagem humana, acento `#820AD1`, feedback positivo);
- Cor padrão do app alterada para o roxo Nubank; `LICENSE` MIT e logo SVG adicionados.

---

## 5. IA real: do parser à LLM (e back)

**Usuário:** relatou falhas do parser — *"quero criar uma reserva de emergência de 5000,
começar com 200 por mês"* não foi entendido, e *"meu salário este mês foi 4000"* gerou descrição
errada. Pediu API real gratuita, citando endpoints `apiaifree.com` e `flm.stonech.at`.

**Agente:**
- Explicou trade-offs: endpoints gratuitos de terceiros não têm SLA e recebem texto do usuário
  (aceitável para demo educacional, documentado); propôs arquitetura híbrida
  **LLM classifica intenção → respostas continuam locais** (consistência, custo, anti-alucinação);
- Primeira versão usou Gemini (free tier oficial), depois **trocada a pedido do usuário**
  pelos dois endpoints indicados, em cadeia de fallback: `apiaifree → flm → parser local`;
- Parser local melhorado como rede de segurança (metas com valor mensal, "reserva de
  emergência", descrições de renda limpas).

---

## 6. Multi-usuário fictício

**Usuário:** pediu tela inicial com aviso de projeto educacional, 5–6 usuários fictícios sem
login, dados salvos por usuário (persistência total), opção de zerar, e cópia do chat no repo.

**Entrega:**
- `users.ts` — 6 perfis fictícios (Ana, Bruno, Carla, Diego, Elisa, Felipe);
- `UserSelect.tsx` — tela de seleção com disclaimer educacional + botão "apagar dados de
  todos os perfis";
- `store.ts` — estado isolado por usuário (`finai-state-v1-{id}` no localStorage);
- Chip de perfil na sidebar para trocar de usuário;
- Este documento (`docs/chat-historico.md`) como registro do processo.

---

## 7. Lições registradas (reflexão do desafio)

- PRD claro antes de pedir à IA → respostas úteis na primeira tentativa;
- Entregas em etapas aproveitam limites de interação do plano gratuito;
- Restrições de formato e tom reduzem retrabalho;
- O LLM foi usado **só para classificação de intenção** — a geração de respostas ficou
  determinística, o que mantém o app auditável e didático;
- Vibe Coding ≠ ausência de engenharia: parser, estado, deploy e fallback continuaram sendo
  decisões técnicas reais.
