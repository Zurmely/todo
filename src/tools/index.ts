import { desenvolvedorTools } from "./desenvolvedor/bundle";
import type { CategoryId, ToolDefinition } from "./types";
import { imagensTools } from "./imagens";
import { pdfTools } from "./pdf";
import { textoUtilidadesTools } from "./texto-utilidades.generated";

import { tool_pix_payload_qr } from "./brasil/pix-payload-qr";
import { tool_boleto_linha_digitavel } from "./brasil/boleto-linha-digitavel";
import { tool_gerador_cpf } from "./brasil/gerador-cpf";
import { tool_validador_cpf } from "./brasil/validador-cpf";
import { tool_gerador_cnpj } from "./brasil/gerador-cnpj";
import { tool_validador_cnpj } from "./brasil/validador-cnpj";
import { tool_cnpj_alfanumerico } from "./brasil/cnpj-alfanumerico";
import { tool_gerador_rg } from "./brasil/gerador-rg";
import { tool_validador_rg } from "./brasil/validador-rg";
import { tool_gerador_cnh } from "./brasil/gerador-cnh";
import { tool_validador_cnh } from "./brasil/validador-cnh";
import { tool_gerador_pis_pasep } from "./brasil/gerador-pis-pasep";
import { tool_validador_pis_pasep } from "./brasil/validador-pis-pasep";
import { tool_gerador_titulo_eleitor } from "./brasil/gerador-titulo-eleitor";
import { tool_validador_titulo_eleitor } from "./brasil/validador-titulo-eleitor";
import { tool_gerador_certidoes } from "./brasil/gerador-certidoes";
import { tool_validador_certidoes } from "./brasil/validador-certidoes";
import { tool_gerador_inscricao_estadual } from "./brasil/gerador-inscricao-estadual";
import { tool_validador_inscricao_estadual } from "./brasil/validador-inscricao-estadual";
import { tool_gerador_empresas } from "./brasil/gerador-empresas";
import { tool_gerador_conta_bancaria } from "./brasil/gerador-conta-bancaria";
import { tool_validador_conta_bancaria } from "./brasil/validador-conta-bancaria";
import { tool_consulta_numero_banco } from "./brasil/consulta-numero-banco";
import { tool_gerador_placa_veiculos } from "./brasil/gerador-placa-veiculos";
import { tool_validador_placa_mercosul } from "./brasil/validador-placa-mercosul";
import { tool_gerador_renavam } from "./brasil/gerador-renavam";
import { tool_validador_renavam } from "./brasil/validador-renavam";
import { tool_gerador_veiculos } from "./brasil/gerador-veiculos";
import { tool_calculo_ferias } from "./brasil/calculo-ferias";
import { tool_calculadora_rescisao } from "./brasil/calculadora-rescisao";
import { tool_calculadora_clt } from "./brasil/calculadora-clt";
import { tool_calculadora_fgts } from "./brasil/calculadora-fgts";
import { tool_salario_liquido } from "./brasil/salario-liquido";
import { tool_simples_nacional } from "./brasil/simples-nacional";
import { tool_consulta_cep } from "./brasil/consulta-cep";
import { tool_gerador_cep } from "./brasil/gerador-cep";
import { tool_contrato_social } from "./brasil/contrato-social";
import { tool_validador_chave_nfe } from "./brasil/validador-chave-nfe";
import { tool_gerador_cartao_credito } from "./brasil/gerador-cartao-credito";
import { tool_validador_cartao_credito } from "./brasil/validador-cartao-credito";
import { tool_gerador_pessoas } from "./brasil/gerador-pessoas";
import { tool_calculadora_porcentagem } from "./matematica/calculadora-porcentagem";
import { tool_conversor_numeros_romanos } from "./matematica/conversor-numeros-romanos";
import { tool_mdc } from "./matematica/mdc";
import { tool_mmc } from "./matematica/mmc";
import { tool_regra_de_3_simples } from "./matematica/regra-de-3-simples";
import { tool_fatorar_numero } from "./matematica/fatorar-numero";
import { tool_area_circulo } from "./matematica/area-circulo";
import { tool_area_quadrado } from "./matematica/area-quadrado";
import { tool_area_retangulo } from "./matematica/area-retangulo";
import { tool_area_triangulo } from "./matematica/area-triangulo";
import { tool_area_trapezio } from "./matematica/area-trapezio";
import { tool_area_paralelogramo } from "./matematica/area-paralelogramo";
import { tool_area_losango } from "./matematica/area-losango";
import { tool_area_elipse } from "./matematica/area-elipse";
import { tool_area_hexagono } from "./matematica/area-hexagono";
import { tool_area_pentagono } from "./matematica/area-pentagono";
import { tool_area_poligono_regular } from "./matematica/area-poligono-regular";
import { tool_area_coroa_circular } from "./matematica/area-coroa-circular";
import { tool_area_setor_circular } from "./matematica/area-setor-circular";

const brasilMatematicaTools: ToolDefinition[] = [
  tool_pix_payload_qr,
  tool_boleto_linha_digitavel,
  tool_gerador_cpf,
  tool_validador_cpf,
  tool_gerador_cnpj,
  tool_validador_cnpj,
  tool_cnpj_alfanumerico,
  tool_gerador_rg,
  tool_validador_rg,
  tool_gerador_cnh,
  tool_validador_cnh,
  tool_gerador_pis_pasep,
  tool_validador_pis_pasep,
  tool_gerador_titulo_eleitor,
  tool_validador_titulo_eleitor,
  tool_gerador_certidoes,
  tool_validador_certidoes,
  tool_gerador_inscricao_estadual,
  tool_validador_inscricao_estadual,
  tool_gerador_empresas,
  tool_gerador_conta_bancaria,
  tool_validador_conta_bancaria,
  tool_consulta_numero_banco,
  tool_gerador_placa_veiculos,
  tool_validador_placa_mercosul,
  tool_gerador_renavam,
  tool_validador_renavam,
  tool_gerador_veiculos,
  tool_calculo_ferias,
  tool_calculadora_rescisao,
  tool_calculadora_clt,
  tool_calculadora_fgts,
  tool_salario_liquido,
  tool_simples_nacional,
  tool_consulta_cep,
  tool_gerador_cep,
  tool_contrato_social,
  tool_validador_chave_nfe,
  tool_gerador_cartao_credito,
  tool_validador_cartao_credito,
  tool_gerador_pessoas,
  tool_calculadora_porcentagem,
  tool_conversor_numeros_romanos,
  tool_mdc,
  tool_mmc,
  tool_regra_de_3_simples,
  tool_fatorar_numero,
  tool_area_circulo,
  tool_area_quadrado,
  tool_area_retangulo,
  tool_area_triangulo,
  tool_area_trapezio,
  tool_area_paralelogramo,
  tool_area_losango,
  tool_area_elipse,
  tool_area_hexagono,
  tool_area_pentagono,
  tool_area_poligono_regular,
  tool_area_coroa_circular,
  tool_area_setor_circular,
];

export type { CategoryId, Priority, ToolDefinition, ToolSource } from "./types";
export { defineTool } from "./define";

export const tools: ToolDefinition[] = [
  ...textoUtilidadesTools,
  ...imagensTools,
  ...desenvolvedorTools,
  ...pdfTools,
  ...brasilMatematicaTools,
];

const seen = new Set<string>();
for (const tool of tools) {
  const key = `${tool.category}/${tool.slug}`;
  if (seen.has(key)) {
    throw new Error(`Duplicate tool registry entry: ${key}`);
  }
  seen.add(key);
}

export function getTool(
  category: string,
  slug: string,
): ToolDefinition | undefined {
  return tools.find((tool) => tool.category === category && tool.slug === slug);
}

export function toolsIn(category: CategoryId): ToolDefinition[] {
  return tools.filter((tool) => tool.category === category);
}

export function featuredTools(): ToolDefinition[] {
  const featured = tools.filter((tool) => tool.featured);
  if (featured.length > 0) return featured;
  return tools.filter((tool) => tool.priority === "p0");
}

export function toolPath(tool: Pick<ToolDefinition, "category" | "slug">): string {
  return `/${tool.category}/${tool.slug}`;
}