# FinAI 💰

Protótipo do app de **Organização de Finanças Pessoais com IA**, desenvolvido para o desafio da
DIO de Vibe Coding. O controle financeiro acontece **por conversa em linguagem natural** — sem
formulários nem planilhas.

## Funcionalidades

- 📝 Registro de gastos e receitas via chat ("gastei 45 no almoço", "recebi 3000 de salário")
- 🏷️ Classificação automática por categoria + correção conversacional
- 🎯 Metas financeiras com acompanhamento de progresso
- 📊 Dashboard com saldo, gastos por categoria e transações recentes
- 💡 Dicas de economia geradas pelo "Agente Financeiro" a partir dos padrões de gasto
- 💾 Persistência local via localStorage (sem backend)

## Como rodar

```bash
npm install
npm run dev
```

Acesse `http://localhost:5173`.

## Como funciona

- `src/lib/parser.ts` — interpreta a intenção da mensagem em PT-BR (despesa, receita, meta,
  resumo, dicas, correção, exclusão)
- `src/lib/categories.ts` — categorias e classificação por palavras-chave
- `src/lib/stats.ts` — estatísticas, progresso de metas e geração de dicas
- `src/lib/brain.ts` — monta as respostas do agente
- `src/lib/store.ts` — estado global + persistência
- `src/components/` — UI do chat e do dashboard
