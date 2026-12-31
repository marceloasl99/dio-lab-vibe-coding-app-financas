<p align="center">
  <img src="app/public/finai-logo.svg" width="110" alt="Logo do FinAI" />
</p>

<h1 align="center">FinAI</h1>
<p align="center">
  <strong>Organização de finanças pessoais por conversa em linguagem natural</strong><br/>
  Entrega do desafio <strong>DIO Academy — Vibe Coding: App de Finanças Pessoais com IA</strong>
</p>

<p align="center">
  <a href="https://marceloasl99.github.io/dio-lab-vibe-coding-app-financas/"><img src="https://img.shields.io/badge/▶️%20Abrir%20demonstração-0d5e48?style=for-the-badge&logo=githubpages&logoColor=white" alt="Abrir demonstração" /></a>
  &nbsp;
  <a href="https://github.com/marceloasl99/dio-lab-vibe-coding-app-financas"><img src="https://img.shields.io/badge/📦%20Repositório-181717?style=for-the-badge&logo=github&logoColor=white" alt="Repositório" /></a>
</p>

<p align="center">
  <a href="https://marceloasl99.github.io/dio-lab-vibe-coding-app-financas/"><img src="https://img.shields.io/badge/demo-GitHub%20Pages-22272e?logo=githubpages&logoColor=white" alt="Demo" /></a>
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Persistência-localStorage-6D28D9" alt="localStorage" />
  <img src="https://img.shields.io/badge/Agente%20Financeiro-Parser%20PT--BR%20determinístico-0EA5E9" alt="Parser PT-BR" />
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-green" alt="Licença MIT" /></a>
</p>

> ⚠️ **Demonstração educacional.** O FinAI **não conecta contas bancárias reais**, não movimenta
> dinheiro e **não possui login**: a tela inicial oferece **6 perfis fictícios** (Ana, Bruno,
> Carla, Diego, Elisa e Felipe) só para demonstrar a persistência por usuário. Todos os dados
> ficam no `localStorage` do navegador de cada perfil. A interpretação de linguagem usa
> **endpoints gratuitos de terceiros** (sem SLA) com fallback para um parser local
determinístico — detalhes e avisos na seção [🧠 Como o Agente Financeiro funciona](#-como-o-agente-financeiro-funciona).

---

## 📑 Sumário

- [⚡ Avalie em 1 minuto](#-avalie-em-1-minuto)
- [🎯 Conceito do app](#-conceito-do-app)
- [📝 Prompt final (PRD) usado com a IA](#-prompt-final-prd-usado-com-a-ia)
- [🤖 Interações com a IA](#-interações-com-a-ia)
- [🧠 Como o Agente Financeiro funciona](#-como-o-agente-financeiro-funciona)
- [✨ Recursos de interface e personalização](#-recursos-de-interface-e-personalização)
- [🏗️ Arquitetura do protótipo](#️-arquitetura-do-protótipo)
- [📁 Estrutura do projeto](#-estrutura-do-projeto)
- [⚙️ Executar localmente](#️-executar-localmente)
- [🚀 Deploy no GitHub Pages](#-deploy-no-github-pages)
- [🧠 Reflexão sobre o processo de Vibe Coding](#-reflexão-sobre-o-processo-de-vibe-coding)
- [📜 Transcript do processo de desenvolvimento](docs/chat-historico.md)
- [⚠️ Limitações da demonstração](#️-limitações-da-demonstração)
- [📜 Licença](#-licença)

---

## ⚡ Avalie em 1 minuto

1. **Escolha um perfil fictício** na tela inicial — o aviso explica que é projeto educacional,
   sem login, com dados isolados por perfil neste navegador. O agente já te cumprimenta e ensina
   os comandos.
2. **Registre um gasto**: digite `gastei 45 no almoço` ou `paguei 89,90 de uber ontem` e veja a classificação automática por categoria.
3. **Registre uma receita**: `recebi 3500 de salário`.
4. **Crie uma meta**: `quero juntar 3000 em 6 meses` ou `quero criar uma reserva de emergência
   de 5000, começando com 200 por mês` — o LLM entende frases completas.
5. **Peça um resumo**: `como foi minha semana?` ou `meu saldo do mês`.
6. **Peça dicas**: `me dá dicas de economia` — o agente analisa seus padrões reais de gasto.
7. **Corrija uma classificação**: `na verdade isso foi transporte` ou `apaga o último gasto`.
8. **Recarregue a página**: tudo continua lá — cada perfil tem dados isolados no navegador.
9. **Troque de perfil** pelo chip na sidebar ou volte à tela inicial para escolher outro.
10. **Mude o tema** (Claro/Escuro/Oceano) e o **idioma** (PT-BR/EN) na barra superior —
    repare no relógio ao vivo e nos gráficos abaixo do chat (alterna 2D/3D).

---

## 🎯 Conceito do app

O **FinAI** transforma o controle financeiro em uma **conversa**. O problema que ele resolve é o
abandono dos apps de finanças tradicionais: formulários longos, categorização manual e orçamentos
que ninguém tem paciência de montar. Aqui, o usuário fala naturalmente e o agente registra,
classifica e organiza tudo automaticamente.

### As 5 funcionalidades-chave do MVP

| # | Funcionalidade | Como funciona no protótipo |
|---|----------------|----------------------------|
| 1 | **Registro de gastos via chat** | Linguagem natural com valores (`45`, `45,90`, `1.500`) e datas relativas (`ontem`, `semana passada`) |
| 2 | **Classificação automática** | Parser de palavras-chave atribui categoria (Alimentação, Transporte, Moradia, Lazer, Saúde, Educação, Compras, Assinaturas) + correção conversacional |
| 3 | **Metas financeiras** | `quero juntar X em N meses` → cálculo de quanto reservar por mês + barra de progresso |
| 4 | **Dicas do Agente Financeiro** | Análise dos padrões de gasto do mês: maior categoria, assinaturas, frequência de alimentação, lembretes de meta e regra 50/30/20 |
| 5 | **Relatórios por conversa** | Resumos de semana/mês/geral com receitas, gastos, saldo e top categorias |

---

## 📝 Prompt final (PRD) usado com a IA

### O que é um PRD e por que ele é a peça central do Vibe Coding

**PRD (Product Requirements Document)** é o documento que descreve **o que** um produto deve
fazer e **para quem** — problema, público-alvo, funcionalidades e critérios de sucesso — sem
prescrever necessariamente **como** construir. Em times de produto, ele é o briefing que alinha
stakeholders, designers e engenheiros antes de qualquer linha de código.

No **Vibe Coding**, o PRD ganha um papel ainda mais decisivo: ele vira **o prompt-mestre que guia
a IA**. Em vez de pedir "crie um app de finanças" (resposta genérica garantida), um bom PRD dá à
IA contexto suficiente para gerar um plano de MVP útil na primeira tentativa — e serve depois
como régua para avaliar criticamente cada resposta. Escrever o PRD *é* a habilidade central do
desafio: é assim que você transforma uma ideia vaga em instruções claras, intencionais e
verificáveis.

O PRD deste projeto está completo em [`PRD.md`](PRD.md). Versão enviada à IA:

```text
# Contexto
Quero criar um aplicativo de Organização de Finanças Pessoais chamado "FinAI", que funciona
principalmente por meio de conversas em linguagem natural com o usuário. A ideia é facilitar o
controle financeiro de forma simples e natural, sem formulários manuais ou planilhas complexas.

# Problema
Muitas pessoas desistem de controlar suas finanças porque os apps atuais exigem muita entrada
manual de dados e pouca personalização. Quero resolver isso com uma experiência de conversa e
recomendações automáticas de economia personalizadas.

# Público-Alvo
Pessoas que querem começar a organizar suas finanças de forma prática e sem complicação,
principalmente iniciantes em finanças pessoais, jovens adultos e profissionais com renda variável.

# Funcionalidades-Chave
1. Registrar gastos via chat em linguagem natural ("gastei 45 no almoço").
2. Classificar automaticamente as transações por categoria.
3. Definir e acompanhar metas financeiras com progresso conversacional.
4. Receber dicas de economia do "Agente Financeiro" com tom educativo e sem julgamento.
5. Visualizar relatórios simples e personalizados por conversa.

# Diretrizes de Experiência (UX) e Design
O app deve seguir uma filosofia de design universal e humanizado, inspirada em bancos digitais
modernos como Nubank:
- Simplicidade extrema: uma ação principal por tela, zero formulários;
- Linguagem humana e próxima, sem jargão financeiro;
- Visual clean e acolhedor: espaço em branco, hierarquia clara, acento marcante
  (referência: roxo Nubank #820AD1), cantos arredondados;
- Feedback imediato e positivo em cada interação;
- Acessibilidade e responsividade.

# Entregável da IA
Gerar um plano de MVP com: fluxo conceitual das telas (onboarding, chat, resumo, metas, dicas),
as 5 funcionalidades prioritárias, recursos necessários e um esboço de validação inicial com
métricas. Usar tom educativo e linguagem acessível, em português.
```

> 💡 **Por que incluí diretrizes de UX no PRD?** No Vibe Coding, "como deve parecer e soar" é tão
> importante quanto "o que deve fazer". Pedir explicitamente um design universal inspirado em
> bancos como o Nubank fez a IA entregar um conceito com personalidade — em vez de um app
> genérico de planilha disfarçada de chat.

---

## 🤖 Interações com a IA

> *Adicione aqui os prints ou vídeos das suas interações com o Lovable/Copilot.*

| Etapa | O que foi pedido à IA | Resultado |
| ----- | --------------------- | --------- |
| 1. Revisão do PRD | Refinar o prompt no Copilot Web | Prompt mais claro, direto e com entregável definido |
| 2. Agente Financeiro | Definir comportamento e tom de voz | Consultor acolhedor, educativo e sem julgamento |
| 3. Fluxo de Telas | Gerar fluxo conceitual das telas | Onboarding → Chat → Dashboard → Metas → Dicas |
| 4. Plano de MVP | Resumo das 5 funcionalidades + validação | Plano priorizado com métricas de sucesso |

<!-- Exemplo de como incluir as imagens:
![Prompt no Lovable](images/lovable-prompt.png)
![Fluxo de telas gerado](images/fluxo-telas.png)
-->

---

## 🧠 Como o Agente Financeiro funciona

O protótipo implementa localmente o comportamento definido no PRD, usando um **pipeline de 3
camadas com fallback em cadeia**:

```mermaid
flowchart LR
    A["💬 Mensagem do usuário<br/>'gastei 45 no almoço'"] --> B["☁️ APIs livres (LLM)<br/>apiaifree → flm"]
    B -->|JSON de intenção| C["🧠 Parser local<br/>src/lib/parser.ts"]
    B -->|falha/timeout| C
    C --> D{"Intenção"}
    D -->|despesa/receita| E["🏷️ Classificador<br/>src/lib/categories.ts"]
    D -->|meta/resumo/dicas| F["📊 Motor de estatísticas<br/>src/lib/stats.ts"]
    E --> G["🗄️ Estado + localStorage<br/>src/lib/store.ts"]
    F --> G
    G --> H["💬 Resposta do agente<br/>src/lib/brain.ts"]
```

**Camada de IA real (APIs gratuitas de terceiros):** `src/lib/llm.ts` chama, em ordem:

1. `https://api.apiaifree.com/v1/chat/completions`
2. `https://flm.stonech.at/v1/chat/completions` (fallback)

Ambos são endpoints **OpenAI-compatible** (`model: "free-ai"`), sem cadastro e sem chave.
O LLM recebe um *system prompt* que exige resposta **estritamente em JSON** com a intenção
estruturada (`kind`, `amount`, `description`, `category`, `dateOffset`, `months`, `name`,
`period`) — as respostas ao usuário continuam sendo geradas **localmente** por `brain.ts`,
com consistência de tom e zero alucinação. Timeout de 8s por provider; se ambos falharem, o
**parser determinístico local** assume — o app nunca fica sem resposta.

> ⚠️ **Aviso de privacidade e estabilidade:** esses endpoints são serviços de terceiros **sem
> SLA**, mantidos por voluntários — podem sair do ar ou mudar sem aviso. A mensagem do usuário
> (apenas o texto atual, sem histórico financeiro) trafega por eles quando disponíveis. Por ser
> um projeto educacional fictício, isso é aceitável; **não use com dados reais sensíveis**.
> Se um dia quiser trocar por um provedor oficial, basta editar `PROVIDERS` em `llm.ts` — o
> contrato de resposta (JSON de intenção) permanece o mesmo.

| Intenção | Exemplos de comandos | Resposta do agente |
|----------|----------------------|--------------------|
| `expense` | "gastei 50 no mercado", "paguei 120 de luz ontem" | Confirma valor, categoria e oferece correção |
| `income` | "recebi 3000 de salário", "ganhei 200 de freelance" | Registra receita e sugere reserva para metas |
| `goal` | "quero juntar 3000 em 6 meses" | Cria meta, calcula valor mensal necessário |
| `goal_progress` | "como estão minhas metas?" | Barras de progresso com % e valor mensal |
| `summary` | "como foi minha semana?", "meu saldo do mês" | Receitas, gastos, saldo e top 3 categorias |
| `tips` | "me dá dicas de economia" | Dicas baseadas nos padrões reais de gasto |
| `recategorize` | "na verdade isso foi transporte" | Corrige a categoria da última transação |
| `delete_last` | "apaga o último gasto" | Remove o último registro |
| `help` / `unknown` | "ajuda", texto não reconhecido | Tutorial de comandos ou pedido de reformulação |

**Camada de IA real:** o app consulta os **endpoints gratuitos de IA** (`apiaifree` → `flm`,
ver seção acima) antes do parser local. O LLM retorna **apenas a intenção estruturada em JSON** — as respostas continuam
sendo geradas localmente, com consistência de tom e zero alucinação. Sem rede ou em caso de
timeout, o parser determinístico assume — o app nunca fica sem resposta.

**Detalhes de implementação:**

- **Normalização PT-BR**: remoção de acentos e minúsculas antes do matching (`normalize()`);
- **Extração de valores**: aceita `45`, `45,90` e `1.500` (milhar), ignorando números que são
  durações temporais (`6 meses`, `2 anos`);
- **Datas relativas**: `ontem`, `anteontem`, `semana passada`, `mês passado`;
- **Classificação por scoring**: cada categoria tem palavras-chave; a de maior pontuação vence
  (com empate favorecendo a primeira da lista);
- **Dicas contextualizadas**: o motor cruza gastos do mês com regras (categoria >30% do total,
  ≥3 assinaturas, ≥10 gastos em alimentação, progresso de metas <30%, regra 50/30/20).

---

## ✨ Recursos de interface e personalização

- **Multi-usuário fictício**: tela inicial com disclaimer educacional e **6 perfis de teste**
  (Ana, Bruno, Carla, Diego, Elisa, Felipe); o perfil escolhido é o "usuário logado" — cada um
  tem transações, metas e chat isolados em `localStorage` (`finai-state-v1-{id}`), com opção de
  zerar por perfil ou todos de uma vez;
- **3 temas visuais** (*Claro* padrão, *Escuro* e *Oceano*) com variáveis CSS, inspirados na
  linguagem visual de bancos digitais (Itaú, Santander, Nubank, Bradesco): cartões com sombra
  suave, hierarquia clara e semântica verde/vermelho para entradas e saídas;
- **TopBar fixa**: relógio ao vivo (data + hora), seletor de **idioma PT-BR/EN** (interface
  traduzida; respostas do agente seguem em PT-BR) e seletor de **tema**;
- **Painel de gráficos interativo** abaixo do chat: gastos por mês em **barras 2D ou 3D**
  (alternância, tooltips com valores), donut de gastos por categoria com hover e linha de saldo
  acumulado dos últimos 6 meses;
- **Chat estilo mensageiro**: bolhas diferenciadas, avatar do agente, sugestões clicáveis,
  renderização de negrito e "digitando…" simulado para resposta natural;
- **Dashboard lateral em tempo real**: saldo total, receitas e gastos do mês, barras de gastos por
  categoria, metas com progresso e últimas 12 transações;
- **Identidade fixa "FinAI"**: nome do app e acento roxo `#820AD1` (referência Nubank) são
  fixos por design — a personalização ficou nos temas e no idioma;
- **Tema dark** com variáveis CSS centralizadas e layout responsivo (sidebar vira topo no mobile);
- **Persistência total no navegador**: transações, metas, histórico do chat e preferências
  (tema + idioma) sobrevivem a reloads — sem backend, sem cadastro, sem tracking.

---

## 🏗️ Arquitetura do protótipo

```mermaid
sequenceDiagram
    autonumber
    actor U as Usuário
    participant C as Chat.tsx
    participant P as parser.ts
    participant B as brain.ts
    participant S as store.ts (localStorage)

    U->>C: "gastei 45 no almoço"
    C->>P: parseIntent(texto)
    P-->>C: { kind: 'expense', amount: 45, ... }
    C->>B: respond(intent, finai, userName)
    B->>S: addTransaction() + guessCategory()
    S-->>B: estado atualizado
    B-->>C: "Anotado! 💸 R$ 45,00 em 🍽️ Alimentação..."
    C-->>U: bolha do agente + sidebar re-renderiza KPIs
```

**Por que 100% client-side?** Para o MVP do desafio, zero backend significa: deploy gratuito no
GitHub Pages, privacidade total (nenhum dado sai do navegador) e foco total na experiência de
conversa — que é exatamente o que o PRD pedia para validar.

---

## 📁 Estrutura do projeto

```
.
├── PRD.md                      # Prompt final (Product Requirements Document)
├── README.md                   # Este arquivo
├── LICENSE                     # MIT
├── docs/
│   └── chat-historico.md       # Transcript sanitizado do processo de Vibe Coding
├── .github/workflows/
│   └── deploy.yml              # Build + deploy automático no GitHub Pages
└── app/                        # Protótipo React + Vite + TypeScript
    ├── index.html
    ├── vite.config.ts          # base para GitHub Pages
    ├── public/
    │   └── finai-logo.svg
    └── src/
        ├── App.tsx             # Layout: sidebar + chat
        ├── App.css             # Tema dark + variáveis de cor
        ├── types.ts            # Transaction, Goal, ChatMessage, Tip
        ├── lib/
        │   ├── parser.ts       # Parser local de intenções PT-BR (fallback)
        │   ├── llm.ts          # APIs livres em cadeia → JSON de intenção
        │   ├── categories.ts   # Categorias + classificação por keywords
        │   ├── stats.ts        # KPIs, metas, dicas do agente
        │   ├── brain.ts        # Respostas do agente por intenção
        │   ├── store.ts        # Estado por usuário + localStorage
        │   ├── prefs.ts        # Preferências (nome, app, cor)
        │   └── users.ts        # 6 perfis fictícios de demonstração
        └── components/
            ├── Chat.tsx        # Interface de conversa + lista de transações
            ├── Sidebar.tsx     # Dashboard: KPIs, categorias, metas, dicas
            ├── ChartsPanel.tsx # Gráficos 2D/3D: meses, categorias (donut), saldo
            ├── TopBar.tsx      # Relógio, idioma PT/EN e seletor de tema
            └── UserSelect.tsx  # Tela inicial: escolha de perfil + disclaimer
```

---

## ⚙️ Executar localmente

```bash
cd app
npm install
npm run dev
```

Não é preciso configurar nenhuma chave: a camada de IA usa os endpoints gratuitos listados em
`app/src/lib/llm.ts` (`PROVIDERS`) e cai no parser local se estiverem indisponíveis.

Acesse `http://localhost:5173`. Para gerar o build de produção:

```bash
npm run build   # saída em app/dist
npm run preview # serve o build localmente
```

---

## 🚀 Deploy no GitHub Pages

O repositório publica automaticamente a cada push na `main` via GitHub Actions
([`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)):

1. **Settings → Pages → Source**: selecione **GitHub Actions**;
2. O workflow roda `npm ci` → `npm run build` → publica `app/dist`;
3. Demo em: **https://marceloasl99.github.io/dio-lab-vibe-coding-app-financas/**

O `base` do Vite já está configurado para o nome do repositório em `app/vite.config.ts`.

> **Nota:** enquanto o Source estiver em *"Deploy from a branch"*, este repositório mantém uma
> cópia do build na raiz (`index.html` + `assets/`) para que o Pages sirva o app mesmo sem o
> workflow. Após migrar o Source para **GitHub Actions**, esses arquivos podem ser removidos —
> e devem ser regenerados com `npm run build && cp -r app/dist/* .` sempre que o modo branch
> continuar ativo e o app mudar.

---

## 🧠 Reflexão sobre o processo de Vibe Coding

### O que funcionou bem

- **Escrever o PRD antes de pedir qualquer coisa à IA** fez toda a diferença: quanto mais claro o
  briefing (problema, público, funcionalidades, formato do entregável), melhores e mais úteis
  foram as respostas.
- **Pedir entregas em etapas** (agente → telas → MVP) evitou respostas genéricas e aproveitou
  melhor o limite de interações do plano gratuito.
- **Definir tom de voz explicitamente** ("educativo, acolhedor, sem julgamento") deixou o
  conceito do agente consistente em todas as respostas.
- **Vibe Coding não é só prompt**: transformar o conceito gerado pela IA em um protótipo real
  exigiu decisões de arquitetura (parser determinístico, estado local, deploy estático) — a IA
  guiou a visão, mas a execução técnica continuou sendo trabalho de engenharia.

### O que não funcionou como esperado

- Primeiras versões do prompt eram genéricas ("crie um app de finanças") e geraram planos rasos
  e clichês. Foi preciso detalhar público-alvo, funcionalidades e formato do entregável.
- A IA tende a inventar funcionalidades demais; foi necessário pedir explicitamente para
  **priorizar um MVP** e justificar cada recurso.
- O limite de 5 interações/dia do plano gratuito exigiu planejamento: prompts curtos e
  assertivos renderam mais que prompts longos e exploratórios.

### O que aprendi sobre conversar com IAs

- **Contexto é rei**: a IA não sabe o que eu quero até eu contar — problema, público e objetivo
  precisam estar explícitos no briefing.
- **Iteração > perfeição**: prompts são rascunhos; revisar e refinar o texto (como se faz com
  qualquer briefing profissional) é parte central do processo.
- **Restrições ajudam**: definir formato de saída e tom reduz muito o retrabalho.
- A habilidade transferível do Vibe Coding não é "escrever prompts mágicos" — é **saber o que
  pedir, por quê, e como avaliar criticamente a resposta**. Isso é pensamento estruturado,
  exatamente o que o mercado procura.

---

## ⚠️ Limitações da demonstração

- O "Agente Financeiro" combina **APIs gratuitas de terceiros sem SLA** (camada de intenção)
  com **parser determinístico local** (fallback e respostas) — não é um LLM de produção e pode
  falhar silenciosamente para o modo local quando os endpoints estiverem fora;
- Dados ficam **somente no navegador** (localStorage, isolados por perfil fictício) — sem
  sincronização entre dispositivos, sem backup em nuvem e sem multi-usuário real;
- Progresso de metas usa o **superávit do mês** (receitas − despesas) como proxy de quanto foi
  reservado — uma simplificação didática;
- Não há autenticação, criptografia de dados nem integração com instituições financeiras —
  fora do escopo de uma demo educacional.

---

## 📜 Licença

[MIT](LICENSE) © Marcelo
