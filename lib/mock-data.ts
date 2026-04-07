export const dashboardSummary = [
  {
    label: "Entradas",
    description: "Receitas consolidadas do mês atual.",
    value: "R$ 8.450,00",
    tone: "income"
  },
  {
    label: "Saídas",
    description: "Gastos categorizados e fechados no período.",
    value: "R$ 4.967,10",
    tone: "expense"
  },
  {
    label: "Saldo final",
    description: "Resultado acumulado após o fechamento mensal.",
    value: "R$ 3.482,90",
    tone: "income"
  }
] as const;

export const recentTransactions = [
  {
    id: "tx-1",
    title: "Cafezinho",
    category: "Mercado/Alimentacao",
    date: "05 abr",
    amount: "R$ 12,00",
    type: "expense"
  },
  {
    id: "tx-2",
    title: "Salario",
    category: "Entrada",
    date: "05 abr",
    amount: "R$ 4.570,00",
    type: "income"
  },
  {
    id: "tx-3",
    title: "Internet",
    category: "Casa",
    date: "06 abr",
    amount: "R$ 119,00",
    type: "expense"
  },
  {
    id: "tx-4",
    title: "Padaria",
    category: "Mercado/Alimentacao",
    date: "06 abr",
    amount: "R$ 28,30",
    type: "expense"
  }
] as const;

export const topCategories = [
  {
    name: "Mercado/Alimentacao",
    count: 18,
    total: "R$ 1.420,90"
  },
  {
    name: "Casa",
    count: 7,
    total: "R$ 2.085,00"
  },
  {
    name: "Lazer",
    count: 9,
    total: "R$ 968,40"
  }
] as const;
