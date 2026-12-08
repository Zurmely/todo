export type CalcField = {
  id: string;
  label: string;
  placeholder?: string;
  suffix?: string;
};

export type CalcDefinition = {
  fields: CalcField[];
  compute: (values: Record<string, number>) => Record<string, number | string>;
  resultLabels: Record<string, string>;
};

function num(value: number): number {
  return Number.isFinite(value) ? value : 0;
}

function pct(value: number): string {
  return `${(value * 100).toFixed(2)}%`;
}

export const calculators: Record<string, CalcDefinition> = {
  "cpc-calculator": {
    fields: [
      { id: "cost", label: "Custo total (R$)" },
      { id: "clicks", label: "Cliques" },
    ],
    compute: ({ cost, clicks }) => ({ cpc: clicks > 0 ? num(cost) / clicks : 0 }),
    resultLabels: { cpc: "CPC (R$)" },
  },
  "cpm-calculator": {
    fields: [
      { id: "cost", label: "Custo total (R$)" },
      { id: "impressions", label: "Impressões" },
    ],
    compute: ({ cost, impressions }) => ({
      cpm: impressions > 0 ? (num(cost) / impressions) * 1000 : 0,
    }),
    resultLabels: { cpm: "CPM (R$)" },
  },
  "ctr-calculator": {
    fields: [
      { id: "clicks", label: "Cliques" },
      { id: "impressions", label: "Impressões" },
    ],
    compute: ({ clicks, impressions }) => ({
      ctr: impressions > 0 ? pct(num(clicks) / impressions) : "0%",
      rate: impressions > 0 ? num(clicks) / impressions : 0,
    }),
    resultLabels: { ctr: "CTR", rate: "Taxa decimal" },
  },
  "roas-calculator": {
    fields: [
      { id: "revenue", label: "Receita (R$)" },
      { id: "cost", label: "Investimento (R$)" },
    ],
    compute: ({ revenue, cost }) => ({
      roas: cost > 0 ? num(revenue) / cost : 0,
    }),
    resultLabels: { roas: "ROAS" },
  },
  "conversion-rate-calculator": {
    fields: [
      { id: "conversions", label: "Conversões" },
      { id: "visitors", label: "Visitantes" },
    ],
    compute: ({ conversions, visitors }) => ({
      rate: visitors > 0 ? pct(num(conversions) / visitors) : "0%",
    }),
    resultLabels: { rate: "Taxa de conversão" },
  },
  "commission-calculator": {
    fields: [
      { id: "sale", label: "Valor da venda (R$)" },
      { id: "rate", label: "Comissão (%)" },
    ],
    compute: ({ sale, rate }) => ({
      commission: (num(sale) * num(rate)) / 100,
    }),
    resultLabels: { commission: "Comissão (R$)" },
  },
  "markup-calculator": {
    fields: [
      { id: "cost", label: "Custo (R$)" },
      { id: "markup", label: "Markup (%)" },
    ],
    compute: ({ cost, markup }) => ({
      price: num(cost) * (1 + num(markup) / 100),
    }),
    resultLabels: { price: "Preço de venda (R$)" },
  },
  "profit-margin-calculator": {
    fields: [
      { id: "revenue", label: "Receita (R$)" },
      { id: "cost", label: "Custo (R$)" },
    ],
    compute: ({ revenue, cost }) => {
      const rev = num(revenue);
      const margin = rev > 0 ? ((rev - num(cost)) / rev) * 100 : 0;
      return { margin, profit: rev - num(cost) };
    },
    resultLabels: { margin: "Margem (%)", profit: "Lucro (R$)" },
  },
  "revenue-calculator": {
    fields: [
      { id: "units", label: "Unidades vendidas" },
      { id: "price", label: "Preço unitário (R$)" },
    ],
    compute: ({ units, price }) => ({ revenue: num(units) * num(price) }),
    resultLabels: { revenue: "Receita (R$)" },
  },
  "break-even-calculator": {
    fields: [
      { id: "fixed", label: "Custos fixos (R$)" },
      { id: "price", label: "Preço unitário (R$)" },
      { id: "variable", label: "Custo variável unitário (R$)" },
    ],
    compute: ({ fixed, price, variable }) => {
      const unitMargin = num(price) - num(variable);
      return {
        units: unitMargin > 0 ? num(fixed) / unitMargin : 0,
      };
    },
    resultLabels: { units: "Ponto de equilíbrio (unidades)" },
  },
};