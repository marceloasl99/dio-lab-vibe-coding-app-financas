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
  <img src="https://img.shields.io/badge/version-v4.0.0-820ad1" alt="Versão" />
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/i18n-PT--BR%20%2F%20EN-16a34a" alt="i18n" />
  <img src="https://img.shields.io/badge/Agente-LLM%20free%20%2B%20parser%20local-0EA5E9" alt="Agente" />
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-green" alt="Licença MIT" /></a>
</p>

> ⚠️ **Demonstração educacional.** O FinAI **não conecta contas bancárias reais**, não movimenta
> dinheiro e **não possui login**: a tela inicial oferece **6 perfis fictícios** (Ana, Bruno,
> Carla, Diego, Elisa e Felipe) só para demonstrar a persistência por usuário. Todos os dados
> ficam no `localStorage` do navegador de cada perfil. A interpretação de linguagem usa
> **endpoints gratuitos de terceiros** (sem SLA) com fallback para um parser local
> determinístico — detalhes e avisos na seção [🧠 Como o Agente Financeiro funciona](#-como-o-agente-financeiro-funciona).

---

## 📑 Sumário

- [⚡ Avalie em 1 minuto](#-avalie-em-1-minuto)
- [🖼️ O app em funcionamento](#️-o-app-em-funcionamento)
- [🎯 Conceito do app](#-conceito-do-app)
- [📝 Prompts usados com a IA](#-prompts-usados-com-a-ia)
- [🤖 Interações com a IA](#-interações-com-a-ia)
- [🧠 Como o Agente Financeiro funciona](#-como-o-agente-financeiro-funciona)
- [📊 Painel de Análise e dados de demonstração](#-painel-de-análise-e-dados-de-demonstração)
- [✨ Recursos de interface](#-recursos-de-interface)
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
   sem login, com dados isolados por perfil neste navegador. Cada perfil já nasce com
   **24 meses de histórico fictício** (salários, contas, mercado, lazer, vendas, dividendos).
2. **Registre um gasto**: `gastei 45 no almoço` ou `paguei 89,90 de uber ontem` — veja a
   classificação automática por categoria.
3. **Registre uma receita**: `recebi 3500 de salário` ou `vendi 200 de produtos` — receitas
   têm categorias próprias (Salário, Renda extra, Vendas, Dividendos).
4. **Crie uma meta**: `quero juntar 3000 em 6 meses` ou `reserva de emergência de 5000,
   começando com 200 por mês`.
5. **Mude o período** no seletor da barra superior (Mês atual → Últimos 24 meses →
   Personalizado) e veja **KPIs, gráficos e resumo lateral** mudarem juntos.
6. **Explore a aba Análise**: gráfico divergente Entradas×Saídas full-width, gráfico de linhas
   com área degradê e pizza por categoria — passe o mouse para tooltips com datas e valores.
7. **Abra a aba Ajuda** para o roteiro de uso e a aba **Perfil** para seus dados fictícios,
   exportar JSON ou apagar tudo.
8. **Troque o idioma** (🇧🇷/🇺🇸) e o **tema** (Claro/Escuro/Oceano) — a interface e até as
   respostas do agente mudam de idioma.
9. **Recarregue a página**: tudo continua lá — cada perfil tem dados isolados no navegador.
10. **Olhe o log da API** acima do rodapé: cada chamada às IAs gratuitas aparece em tempo real
    (provider, status, latência e intenção detectada).

---

## 🖼️ O app em funcionamento

| Tela inicial — escolha do perfil fictício | Assistente — chat + resumo do período |
|:---:|:---:|
| ![Seleção de perfil](images/01-selecao-perfil.png) | ![Assistente](images/02-assistente.png) |

| Aba Análise — gráficos interativos | Aba Ajuda — roteiro de uso |
|:---:|:---:|
| ![Análise](images/03-analise.png) | ![Ajuda](images/04-ajuda.png) |

| Aba Perfil — dados fictícios | Tema Escuro + idioma EN |
|:---:|:---:|
| ![Perfil](images/05-perfil.png) | ![Dark + EN](images/06-analise-dark-en.png) |

---

## 🎯 Conceito do app

O **FinAI** transforma o controle financeiro em uma **conversa**. O problema que ele resolve é o
abandono dos apps de finanças tradicionais: formulários longos, categorização manual e orçamentos
que ninguém tem paciência de montar. Aqui, o usuário fala naturalmente e o agente registra,
classifica e organiza tudo automaticamente — inspirado na linguagem visual de bancos digitais
como Nubank, Itaú, Santander e Bradesco.

### As 5 funcionalidades-chave do MVP

| # | Funcionalidade | Como funciona no protótipo |
|---|----------------|----------------------------|
| 1 | **Registro de gastos via chat** | Linguagem natural PT-BR e EN, valores (`45`, `45,90`, `1.500`) e datas relativas (`ontem`, `last week`) |
| 2 | **Classificação automática** | LLM (APIs gratuitas) → JSON de intenção; fallback parser local PT-BR/EN com categorias de despesa **e de receita** |
| 3 | **Metas financeiras** | `quero juntar X em N meses` → cálculo mensal + barra de progresso |
| 4 | **Dicas do Agente Financeiro** | Análise dos padrões de gasto: maior categoria, assinaturas, alimentação frequente, lembretes de meta, regra 50/30/20 |
| 5 | **Relatórios por conversa e gráficos** | Resumos de semana/mês/geral + painel de análise com período global, gráficos interativos e lançamentos programados |

---

## 📝 Prompts usados com a IA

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

O PRD completo está em [`PRD.md`](PRD.md). Abaixo estão **todos os prompts** usados no processo,
sanitizados (sem dados pessoais ou credenciais).

### Prompt 1 — PRD enviado à IA (Lovable/Copilot)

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

### Prompt 2 — System prompt do classificador de intenções (LLM)

Este é o prompt que o app envia às APIs gratuitas de IA para transformar a mensagem do usuário
em **JSON de intenção estruturado** (implementado em `app/src/lib/llm.ts`):

```text
Você é um classificador de intenções para um app brasileiro de finanças pessoais chamado FinAI.
O usuário conversa em português do Brasil, de forma livre e informal.

Analise a mensagem e responda APENAS com um JSON válido (sem markdown, sem explicação):
{
  "kind": "expense|income|goal|goal_progress|summary|tips|recategorize|delete_last|help|greeting|unknown",
  "amount": número ou null,
  "description": "descrição curta do gasto/receita em PT-BR ou null",
  "category": "alimentacao|transporte|moradia|lazer|saude|educacao|compras|assinaturas|salario|renda_extra|vendas|dividendos|outros ou null",
  "dateOffset": "hoje|ontem|anteontem|semana_passada|mes_passado",
  "months": número ou null,
  "name": "nome da meta ou null",
  "period": "week|month|all ou null"
}

Regras:
- "expense" = gasto/despesa; "income" = receita/entrada (use salario|renda_extra|vendas|dividendos)
- "goal" = criar meta de economia; "recategorize" = corrigir categoria do último lançamento
- "summary" = pedir resumo/saldo; "tips" = pedir dicas; "delete_last" = apagar último lançamento
- "help" = pedir ajuda; "greeting" = só saudação; "unknown" = não entendeu
- amount: valor monetário principal (nunca use números de prazo como "6 meses")
- description: resumo limpo da transação, sem verbos nem valores — na mesma língua do usuário
- dateOffset: offset temporal mencionado; use "hoje" se não houver
- Em "goal", extraia target no amount e o nome do objetivo em "name"
- Se a mensagem for ambígua mas claramente sobre dinheiro, prefira "expense" ou "income"
```

> 🔒 **Sanitização:** os prompts acima não contêm chaves de API, tokens, dados pessoais nem
> endpoints com credenciais — podem ser publicados com segurança.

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
O LLM recebe o *system prompt* da seção anterior e devolve **apenas a intenção estruturada em
JSON** — as respostas ao usuário continuam sendo geradas **localmente** por `brain.ts`,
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
| `expense` | "gastei 50 no mercado", "spent 45 on lunch" | Confirma valor, categoria e oferece correção |
| `income` | "recebi 3000 de salário", "received 2000" | Registra receita (Salário/Renda extra/Vendas/Dividendos) e sugere reserva |
| `goal` | "quero juntar 3000 em 6 meses" | Cria meta, calcula valor mensal necessário |
| `goal_progress` | "como estão minhas metas?" | Barras de progresso com % e valor mensal |
| `summary` | "como foi minha semana?", "my balance" | Receitas, gastos, saldo e top categorias do período |
| `tips` | "me dá dicas de economia" | Dicas baseadas nos padrões reais de gasto |
| `recategorize` | "na verdade isso foi transporte" | Corrige a categoria da última transação |
| `delete_last` | "apaga o último gasto" | Remove o último registro |
| `help` / `unknown` | "ajuda", "help", texto não reconhecido | Tutorial de comandos ou pedido de reformulação |

**Detalhes de implementação:**

- **Parser bilíngue**: o parser local entende comandos em PT-BR e EN (verbos, datas relativas,
  metas, resumos); o LLM também é instruído a preencher descrições no idioma do usuário;
- **Categorias de despesa e de receita**: Alimentação, Transporte, Moradia, Lazer, Saúde,
  Educação, Compras, Assinaturas **+ Salário, Renda extra, Vendas, Dividendos** — com scoring
  por palavras-chave e normalização sem acentos;
- **Extração de valores**: aceita `45`, `45,90` e `1.500` (milhar), ignorando números que são
  durações temporais (`6 meses`, `2 anos`);
- **Datas relativas**: `ontem`, `anteontem`, `semana passada`, `mês passado`, `yesterday`,
  `last week`, `last month`;
- **Dicas contextualizadas**: o motor cruza gastos do mês com regras (categoria >30% do total,
  ≥3 assinaturas, ≥10 gastos em alimentação, progresso de metas <30%, regra 50/30/20).

---

## 📊 Painel de Análise e dados de demonstração

### Dados fictícios por perfil

Cada um dos 6 perfis fictícios nasce com um **estado semeado deterministicamente**
(`src/lib/seed.ts`):

- **24 meses de histórico** de transações — salários, freelance, dividendos, vendas
  ocasionais, contas fixas (aluguel, condomínio, energia, água, internet, celular, plano de
  saúde, escola), provisões de mercado/transporte e gastos variáveis realistas;
- **Lançamentos programados recorrentes** (`scheduled`) — estimativas de entradas e saídas
  para os próximos meses (salário dia 5, freelance dia 20, contas de consumo estimadas,
  provisões etc.), exibidos no painel lateral com `*` nos itens estimados;
- **Metas coerentes** com a persona de cada perfil (ex.: Ana → reserva de emergência,
  Diego → quitar cartão, Elisa → viagem);
- O seed só é aplicado **no primeiro acesso** de cada perfil; depois disso o usuário manda.

### Seletor de período global

Um único seletor na **barra superior** (ao lado das abas) controla o período de **todas** as
telas: *Mês atual* (padrão), *Mês anterior*, *Últimos 12 meses*, *Últimos 24 meses* e
*Personalizado* (mês/ano de início e fim). Ele alimenta:

- **KPIs** da aba Análise (Saldo, Entradas, Saídas do período);
- **Gráfico divergente** Entradas × Saídas por categoria (largura total, escala automática);
- **Gráfico de linhas** do fluxo mensal/diário com área em degradê;
- **Gráfico de pizza** das saídas por categoria;
- **Resumo do período** no painel lateral do Assistente + projeção de saldo com os
  lançamentos programados.

### Tooltips interativos

Todos os gráficos respondem ao mouse: passar sobre uma categoria (barras ou pizza) abre um
tooltip flutuante com totais de entradas/saídas, percentual e os **últimos lançamentos com
data, descrição e valor**; sobre o gráfico de linhas, mostra entradas/saídas/saldo do ponto.

---

## ✨ Recursos de interface

- **Layout por abas** em largura total: 💬 **Assistente** (chat + painel lateral), 📊 **Análise**
  (KPIs + gráficos), ❓ **Ajuda** (roteiro de uso e comandos) e 👤 **Perfil** (dados fictícios,
  transações, exportar JSON, trocar perfil, apagar dados);
- **TopBar fixa**: logo FinAI, abas, **seletor de período global**, chip do perfil logado,
  **relógio ao vivo**, seletor de **idioma PT-BR/EN** e seletor de **tema**;
- **i18n completo**: interface, onboarding e **respostas do agente** em PT-BR ou EN;
- **3 temas visuais** (*Claro* padrão, *Escuro* e *Oceano*) com variáveis CSS, inspirados na
  linguagem visual de bancos digitais (Itaú, Santander, Nubank, Bradesco);
- **Painel lateral do Assistente**: resumo do período (entradas, saídas, saldo), lançamentos
  programados futuros e saldo estimado;
- **Chat estilo mensageiro**: bolhas diferenciadas, avatar do agente, sugestões clicáveis,
  renderização de negrito e "digitando…" simulado;
- **Log da API em tempo real** (estilo console dev) acima do rodapé: cada chamada às IAs
  gratuitas mostra hora, provider, status (✅/❌/⏱️/⚠️), latência e intenção detectada;
- **Footer** com versão do app (`v4.0.0`) e disclaimer educacional;
- **Persistência total no navegador**: transações, metas, programados, chat e preferências
  sobrevivem a reloads — sem backend, sem cadastro, sem tracking; opção de zerar por perfil
  ou todos de uma vez.

---

## 🏗️ Arquitetura do protótipo

```mermaid
sequenceDiagram
    autonumber
    actor U as Usuário
    participant C as Chat.tsx
    participant L as llm.ts (APIs livres)
    participant P as parser.ts
    participant B as brain.ts
    participant S as store.ts (localStorage)

    U->>C: "gastei 45 no almoço"
    C->>L: interpretWithLLM(texto)
    L-->>C: Intent (JSON) ou null
    Note over C,P: fallback se LLM falhar
    C->>P: parseIntent(texto)
    P-->>C: { kind: 'expense', amount: 45, ... }
    C->>B: respond(intent, finai, userName, lang)
    B->>S: addTransaction() + guessCategory()
    S-->>B: estado atualizado
    B-->>C: "Anotado! 💸 R$ 45,00 em 🍽️ Alimentação..."
    C-->>U: bolha do agente + KPIs/gráficos re-renderizam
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
        ├── App.tsx             # Shell: TopBar + abas + ApiLog + Footer
        ├── App.css             # Temas (variáveis CSS) + layout
        ├── types.ts            # Transaction, Goal, ScheduledItem, ChatMessage
        ├── lib/
        │   ├── parser.ts       # Parser local de intenções PT-BR/EN (fallback)
        │   ├── llm.ts          # APIs livres em cadeia → JSON de intenção + log
        │   ├── apilog.ts       # Log em tempo real das chamadas de API
        │   ├── categories.ts   # Categorias de despesa e receita + keywords
        │   ├── stats.ts        # KPIs, metas, dicas, stats por período
        │   ├── period.ts       # Períodos globais → intervalo de datas
        │   ├── seed.ts         # Dados fictícios: 24 meses + programados
        │   ├── brain.ts        # Respostas do agente bilíngues por intenção
        │   ├── store.ts        # Estado por usuário + localStorage (v4)
        │   ├── prefs.ts        # Preferências (tema + idioma)
        │   ├── i18n.ts         # Dicionários PT-BR/EN + onboarding
        │   └── users.ts        # 6 perfis fictícios de demonstração
        └── components/
            ├── Chat.tsx        # Interface de conversa + TransactionList
            ├── TopBar.tsx      # Abas, período global, relógio, idioma, tema
            ├── MonthPanel.tsx  # Resumo do período + lançamentos programados
            ├── AnalysisTab.tsx # KPIs + gráficos da aba Análise
            ├── ChartsPanel.tsx # Divergente, linhas c/ área, pizza, tooltips
            ├── HelpTab.tsx     # Ajuda: roteiro de uso e comandos
            ├── ProfileTab.tsx  # Meus dados fictícios + transações + reset
            ├── ApiLog.tsx      # Console dev do tráfego das APIs de IA
            ├── Footer.tsx      # Versão + disclaimer educacional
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
  exigiu decisões de arquitetura (parser determinístico, estado local, deploy estático, seeds
  de demonstração) — a IA guiou a visão, mas a execução técnica continuou sendo trabalho de
  engenharia.

### O que não funcionou como esperado

- Primeiras versões do prompt eram genéricas ("crie um app de finanças") e geraram planos rasos
  e clichês. Foi preciso detalhar público-alvo, funcionalidades e formato do entregável.
- A IA tende a inventar funcionalidades demais; foi necessário pedir explicitamente para
  **priorizar um MVP** e justificar cada recurso.
- O limite de interações do plano gratuito exigiu planejamento: prompts curtos e assertivos
  renderam mais que prompts longos e exploratórios.
- APIs gratuitas de terceiros mostraram na prática a importância do **fallback local**: quando
  os endpoints falham ou variam, o parser determinístico mantém o app funcional — lição direta
  sobre confiabilidade em sistemas com dependências externas.

### O que aprendi sobre conversar com IAs

- **Contexto é rei**: a IA não sabe o que eu quero até eu contar — problema, público e objetivo
  precisam estar explícitos no briefing.
- **Iteração > perfeição**: prompts são rascunhos; revisar e refinar o texto (como se faz com
  qualquer briefing profissional) é parte central do processo.
- **Restrições ajudam**: definir formato de saída (JSON de intenção) e tom reduz muito o
  retrabalho — e permite combinar IA generativa com lógica determinística local.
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
- Lançamentos programados são **estimativas visuais** — não geram transações automaticamente;
- Não há autenticação, criptografia de dados nem integração com instituições financeiras —
  fora do escopo de uma demo educacional.

---

## 📜 Licença

[MIT](LICENSE) © Marcelo
