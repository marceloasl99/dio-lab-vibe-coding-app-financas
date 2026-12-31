# PRD — FinAI: Organização de Finanças Pessoais com Conversa

## Contexto

Quero criar um aplicativo de Organização de Finanças Pessoais chamado **FinAI**, que funciona
principalmente por meio de **conversas em linguagem natural** com o usuário. A ideia é facilitar o
controle financeiro de forma simples, natural e sem atrito: o usuário conversa como falaria com um
amigo ou um consultor financeiro, e o app entende, registra e organiza tudo automaticamente.

## Problema

Muitas pessoas desistem de controlar suas finanças porque os aplicativos atuais exigem **muita
entrada manual de dados** (formulários, planilhas, categorização item por item) e a criação de
orçamentos é vista como algo tedioso e demorado. Além disso, apps genéricos não entendem a rotina
real de cada pessoa nem oferecem orientação personalizada sobre como economizar.

Quero resolver isso com uma experiência de **conversa simples**, na qual **agentes de IA** criam
**planos de economia personalizados e automatizados**, adaptados à realidade de cada usuário.

## Público-Alvo

Pessoas que querem começar a organizar suas finanças de forma prática e sem complicação,
principalmente:

- **Iniciantes em finanças pessoais**, que nunca mantiveram um orçamento;
- Jovens adultos e profissionais que recebem renda variável ou têm dificuldade em acompanhar
  gastos do dia a dia;
- Pessoas que odeiam planilhas e formulários e preferem conversar a preencher campos.

## Funcionalidades-Chave

1. **Registrar gastos via chat em linguagem natural** — o usuário escreve algo como "gastei 45
   reais no almoço" ou "paguei 120 de conta de luz" e o app registra, interpreta valores,
   datas relativas ("ontem", "semana passada") e cria a transação automaticamente.
2. **Classificar automaticamente as transações** — o agente de IA categoriza cada gasto
   (alimentação, transporte, lazer, moradia etc.) e permite correção conversacional
   ("na verdade isso foi transporte").
3. **Definir e acompanhar metas financeiras** — o usuário define objetivos ("quero juntar 3 mil
   para uma viagem em 6 meses") e o app calcula quanto precisa guardar por mês e mostra o
   progresso de forma conversacional.
4. **Receber dicas de economia do "Agente Financeiro"** — um consultor financeiro pessoal com tom
   educativo e acessível, que analisa os padrões de gasto e envia sugestões proativas
   ("notei que você gasta bastante com delivery; que tal cozinhar 2x por semana?").
5. **Visualizar relatórios simples e personalizados** — resumos semanais/mensais gerados por
   conversa ("como foi minha semana?") e gráficos simples de gastos por categoria, sempre
   acompanhados de uma leitura em linguagem natural.

## Diretrizes de Experiência (UX) e Design

O app deve seguir uma filosofia de **design universal e humanizado**, inspirada em bancos digitais
modernos como **Nubank**:

- **Simplicidade extrema**: uma ação principal por tela, zero formulários, zero menus complexos;
- **Linguagem humana e próxima**: o agente fala como uma pessoa — sem jargão financeiro, sem
  termos em inglês desnecessários, sempre explicando quando precisar;
- **Visual clean e acolhedor**: bastante espaço em branco, hierarquia visual clara, cores suaves
  com um acento marcante (referência: roxo Nubank `#820AD1`), cantos arredondados e ilustração
  amigável;
- **Feedback imediato e positivo**: cada interação gera confirmação clara e incentivadora
  ("Anotado!", "Meta criada!") — nunca telas de erro ou mensagens frias;
- **Acessibilidade**: contraste adequado, textos legíveis, funciona bem em celular e desktop;
- **Confiança sem burocracia**: transmitir seriedade financeira com leveza — como o Nubank fez
  com o roxo.

## Requisitos Não Funcionais / Diretrizes

- **Tom de voz**: educativo, leve, acolhedor e sem julgamento — nunca constranger o usuário por
  gastos; sempre oferecer alternativas e incentivo.
- **Privacidade**: dados financeiros sensíveis; o app deve deixar claro como os dados são usados.
- **Acessibilidade**: linguagem simples, sem jargão financeiro; sempre explicar termos quando
  necessário.
- **MVP primeiro**: priorizar as funcionalidades que geram valor imediato (registro via chat e
  classificação) antes de recursos avançados.

## Entregável da IA

Gerar um **plano de MVP** contendo:

1. **Principais telas do app** (fluxo conceitual de telas), simulando a interação por conversa:
   - Tela de boas-vindas/onboarding conversacional;
   - Tela principal de chat com o agente financeiro;
   - Tela de resumo do mês / dashboard de gastos;
   - Tela de metas financeiras;
   - Tela de dicas e recomendações de economia.
2. **Recursos necessários para o MVP**: as 5 funcionalidades prioritárias, integrações
   necessárias (processamento de linguagem natural, categorização, armazenamento de dados) e o
   que pode ficar para versões futuras.
3. **Esboço de validação inicial**: como medir se o app cumpre seu propósito — métricas sugeridas
   (ex.: % de transações registradas sem edição manual, frequência de uso semanal, evolução do
   saldo das metas) e um plano de testes com usuários.

Usar **tom educativo e linguagem acessível, em português**.
