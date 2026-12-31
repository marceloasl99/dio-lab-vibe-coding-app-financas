# 💸 FinAI — App de Organização de Finanças Pessoais com Vibe Coding

> Projeto do desafio **"App de Organização de Finanças Pessoais com IA"** da
> [Digital Innovation One](https://github.com/digitalinnovationone/dio-lab-vibe-coding-app-financas).
> Desenvolvido usando o **jeito Vibe de programar**: descrevendo a ideia em linguagem natural e
> guiando a IA (Copilot/Lovable) para transformar intenção em conceito de produto.

---

## 📋 O que é este repositório

Este repositório contém o **conceito completo** do app **FinAI**, um aplicativo de organização de
finanças pessoais que funciona **por conversa em linguagem natural**. O foco do desafio não era
escrever código, e sim **guiar a IA com prompts claros e estruturados** (PRD) para gerar o plano
do MVP, o comportamento do agente financeiro e o fluxo de telas.

---

## 📝 Prompt Final (PRD) usado com a IA

> O PRD completo está em [`PRD.md`](PRD.md). Segue abaixo a versão resumida enviada ao Lovable:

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

# Entregável da IA
Gerar um plano de MVP com: fluxo conceitual das telas (onboarding, chat, resumo, metas, dicas),
as 5 funcionalidades prioritárias, recursos necessários e um esboço de validação inicial com
métricas. Usar tom educativo e linguagem acessível, em português.
```

---

## 🤖 Interações com a IA

> *Adicione aqui os prints ou vídeos das suas interações com o Lovable/Copilot.*

| Etapa | O que foi pedido | Resultado |
| ----- | ---------------- | --------- |
| Revisão do PRD | Refinar o prompt no Copilot Web | Prompt mais claro e direto |
| Agente Financeiro | Definir tom de voz e comportamento do consultor | Agente acolhedor, educativo e sem julgamento |
| Fluxo de Telas | Gerar fluxo conceitual das telas | Onboarding → Chat → Dashboard → Metas → Dicas |
| Plano de MVP | Resumo das 5 funcionalidades + validação | Plano priorizado com métricas de sucesso |

<!-- Exemplo de como incluir as imagens:
![Prompt no Lovable](images/lovable-prompt.png)
![Fluxo de telas gerado](images/fluxo-telas.png)
-->

---

## 🛠️ Protótipo funcional

Além do conceito, este repositório inclui um **protótipo web funcional** do FinAI em [`app/`](app/)
(React + Vite + TypeScript), que simula o Agente Financeiro com parsing de linguagem natural em
português:

- Chat que interpreta comandos como *"gastei 45 no almoço"*, *"recebi 3000 de salário"* e
  *"quero juntar 3000 em 6 meses"*;
- Classificação automática de gastos por categoria com correção conversacional;
- Dashboard com saldo, gastos por categoria, metas com barra de progresso e dicas do agente;
- Persistência local (localStorage) — sem backend necessário.

### Como rodar

```bash
cd app
npm install
npm run dev
```

Depois acesse `http://localhost:5173`.

---

## 💡 Conceito do App

O **FinAI** transforma o controle financeiro em uma **conversa**. Em vez de abrir planilhas ou
preencher formulários, o usuário simplesmente fala:

- *"Gastei 32 reais no mercado"* → o app registra, categoriza e atualiza o resumo do mês;
- *"Quero juntar 3 mil para uma viagem"* → o app cria a meta, calcula a economia mensal necessária
  e acompanha o progresso;
- *"Como foi minha semana?"* → o app apresenta um resumo com destaques e um gráfico simples de
  gastos por categoria, sempre com uma leitura em linguagem natural.

O diferencial está no **Agente Financeiro**: um consultor pessoal que analisa padrões de gasto e
envia dicas proativas de economia, com tom leve e educativo — nunca constrangendo o usuário.

### Funcionalidades do MVP

1. **Registro de gastos via chat** em linguagem natural, com interpretação de valores e datas
   relativas ("ontem", "semana passada");
2. **Classificação automática** de transações por categoria, com correção conversacional;
3. **Metas financeiras** com cálculo automático de quanto guardar por mês;
4. **Dicas de economia** personalizadas baseadas nos padrões de gasto;
5. **Relatórios conversacionais** (resumo semanal/mensal e gastos por categoria).

---

## 🧠 Reflexão sobre o processo

### O que funcionou bem

- Escrever o **PRD antes de pedir qualquer coisa à IA** fez toda a diferença: quanto mais claro o
  briefing, melhores e mais úteis foram as respostas.
- Pedir entregas em etapas (agente → telas → MVP) evitou respostas genéricas e aproveitou melhor
  o limite de interações do plano gratuito.
- O tom de voz definido explicitamente ("educativo, acolhedor, sem julgamento") deixou o
  conceito do agente muito mais consistente.

### O que não funcionou como esperado

- Primeiras versões do prompt eram muito genéricas ("crie um app de finanças") e geraram planos
  rasos e clichês. Foi preciso detalhar público-alvo, funcionalidades e formato do entregável.
- A IA tende a inventar funcionalidades demais; foi necessário pedir explicitamente para
  **priorizar um MVP** e justificar cada recurso.

### O que aprendi sobre conversar com IAs

- **Contexto é rei**: a IA não sabe o que eu quero até eu contar — problema, público e objetivo
  precisam estar explícitos.
- **Iteração > perfeição**: prompts são rascunhos; revisar e refinar o texto (como se faz com
  qualquer briefing profissional) é parte central do processo.
- **Restrições ajudam**: definir formato de saída ("plano de MVP com telas, recursos e
  validação") e tom ("português, acessível") reduz muito o retrabalho.
- Vibe Coding não é "a IA faz tudo": é **saber o que pedir, por quê, e como avaliar a resposta** —
  a habilidade transferível é o pensamento estruturado, não o prompt em si.

---

## 🚀 Como este conceito poderia virar produto

- **Stack sugerida**: app mobile (React Native/Flutter) + backend com LLM para interpretar o chat
  e classificar transações;
- **MVP em fases**: Fase 1 — chat + registro/categorização; Fase 2 — metas; Fase 3 — dicas
  proativas e relatórios;
- **Validação**: medir % de transações registradas sem edição manual, frequência semanal de uso e
  evolução do saldo das metas em testes com usuários reais.

---

*Desafio desenvolvido como parte do curso da DIO — Vibe Coding.*
