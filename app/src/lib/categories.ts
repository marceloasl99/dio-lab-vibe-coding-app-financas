import type { CategoryId } from '../types';

export interface Category {
  id: CategoryId;
  label: string;
  icon: string;
  keywords: string[];
}

export const CATEGORIES: Category[] = [
  { id: 'alimentacao', label: 'Alimentação', icon: '🍽️', keywords: ['alimento', 'comida', 'restaurante', 'lanche', 'ifood', 'ifood', 'pizza', 'hamburguer', 'marmita', 'cafe', 'café', 'almoço', 'almoco', 'jantar', 'mercado', 'supermercado', 'feira', 'padaria', 'delivery', 'acai', 'açaí', 'sorvete', 'doce', 'bebida', 'cerveja', 'vinho', 'restaurante', 'mcdonald', 'burger', 'subway', 'outback', 'kfc', 'grelhado'] },
  { id: 'transporte', label: 'Transporte', icon: '🚗', keywords: ['transporte', 'uber', '99', 'taxi', 'táxi', 'combustivel', 'combustível', 'gasolina', 'etanol', 'etanol', 'estacionamento', 'pedagio', 'pedágio', 'ônibus', 'onibus', 'metro', 'metrô', 'trem', 'bilhete', 'passagem', 'manutencao carro', 'oficina', 'ipva', 'seguro carro'] },
  { id: 'moradia', label: 'Moradia', icon: '🏠', keywords: ['moradia', 'aluguel', 'condominio', 'condomínio', 'conta de luz', 'luz', 'energia', 'agua', 'água', 'internet', 'wifi', 'gas', 'gás', 'reforma', 'pintura', 'material construção', 'iptu', 'financiamento'] },
  { id: 'lazer', label: 'Lazer', icon: '🎮', keywords: ['lazer', 'cinema', 'teatro', 'show', 'festa', 'bar', 'pub', 'viagem', 'hotel', 'airbnb', 'passagem aerea', 'streaming', 'netflix', 'spotify', 'jogo', 'steam', 'parque', 'museu', 'ingresso', 'festival', 'rodeio'] },
  { id: 'saude', label: 'Saúde', icon: '💊', keywords: ['saude', 'saúde', 'farmacia', 'farmácia', 'remedio', 'remédio', 'consulta', 'médico', 'medico', 'dentista', 'hospital', 'exame', 'academia', 'personal', 'plano de saude', 'psicologo', 'terapia', 'vacina'] },
  { id: 'educacao', label: 'Educação', icon: '📚', keywords: ['educacao', 'educação', 'curso', 'livro', 'escola', 'faculdade', 'universidade', 'mensalidade', 'material escolar', 'udemy', 'alura', 'aula', 'certificacao', 'certificação'] },
  { id: 'compras', label: 'Compras', icon: '🛍️', keywords: ['compra', 'loja', 'roupa', 'sapato', 'presente', 'eletronico', 'eletrônico', 'celular', 'notebook', 'amazon', 'shopee', 'mercado livre', 'magalu', 'fashion', 'cosmetico', 'maquiagem', 'perfume', 'joia'] },
  { id: 'assinaturas', label: 'Assinaturas', icon: '🔁', keywords: ['assinatura', 'assinatura', 'netflix', 'spotify', 'amazon prime', 'prime video', 'disney', 'hbo', 'globoplay', 'deezer', 'icloud', 'google one', 'microsoft 365', 'adobe'] },
];

/** Categorias de entrada (receitas) — separadas das de despesa. */
export const INCOME_CATEGORIES: Category[] = [
  { id: 'salario', label: 'Salário', icon: '🧾', keywords: ['salario', 'salário', 'holerite', 'provento', 'ordenado', 'pagamento fixo', 'clt', 'contrato'] },
  { id: 'renda_extra', label: 'Renda extra', icon: '💼', keywords: ['freelance', 'freela', 'bico', 'renda extra', 'comissao', 'comissão', 'bonus', 'bônus', '13 salario', 'ferias', 'férias', 'extra'] },
  { id: 'vendas', label: 'Vendas', icon: '🏷️', keywords: ['venda', 'vendi', 'mercadoria', 'revenda', 'marketplace', 'produto', 'cliente pagou'] },
  { id: 'dividendos', label: 'Dividendos', icon: '📈', keywords: ['dividendo', 'dividendos', 'aplicacao', 'investimento', 'cdb', 'tesouro', 'fii', 'rendimento', 'juros'] },
];

export const DEFAULT_CATEGORY: CategoryId = 'outros';

export function categoryById(id: CategoryId): Category {
  return (
    CATEGORIES.find((c) => c.id === id) ??
    INCOME_CATEGORIES.find((c) => c.id === id) ??
    { id: 'outros', label: 'Outros', icon: '📦', keywords: [] }
  );
}

/** Remove acentos e coloca em minúsculas para facilitar o matching. */
export function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '');
}

/** Tenta descobrir a categoria a partir de um texto livre. */
export function guessCategory(text: string): CategoryId {
  const t = normalize(text);
  // Pontua cada categoria pelo número de keywords encontradas
  let best: CategoryId = DEFAULT_CATEGORY;
  let bestScore = 0;
  for (const cat of [...CATEGORIES, ...INCOME_CATEGORIES]) {
    let score = 0;
    for (const kw of cat.keywords) {
      const nkw = normalize(kw);
      if (t.includes(nkw)) score += nkw.includes(' ') ? 2 : 1;
    }
    if (score > bestScore) {
      bestScore = score;
      best = cat.id;
    }
  }
  return best;
}

/** Encontra a categoria mencionada explicitamente no texto (para recategorização). */
export function findCategoryMention(text: string): CategoryId | null {
  const t = normalize(text);
  for (const cat of [...CATEGORIES, ...INCOME_CATEGORIES]) {
    for (const kw of cat.keywords) {
      if (t.includes(normalize(kw))) return cat.id;
    }
    if (t.includes(normalize(cat.label))) return cat.id;
  }
  if (t.includes('outro')) return 'outros';
  return null;
}
