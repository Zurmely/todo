import type { ComponentType } from "react";

import _brasil_boleto_linha_digitavel from "@/components/tools/brasil/BoletoLinhaDigitavel";
import _brasil_calculadora_clt from "@/components/tools/brasil/CalculadoraClt";
import _brasil_calculadora_fgts from "@/components/tools/brasil/CalculadoraFgts";
import _brasil_calculadora_rescisao from "@/components/tools/brasil/CalculadoraRescisao";
import _brasil_calculo_ferias from "@/components/tools/brasil/CalculoFerias";
import _brasil_cnpj_alfanumerico from "@/components/tools/brasil/CnpjAlfanumerico";
import _brasil_consulta_cep from "@/components/tools/brasil/ConsultaCep";
import _brasil_consulta_numero_banco from "@/components/tools/brasil/ConsultaNumeroBanco";
import _brasil_contrato_social from "@/components/tools/brasil/ContratoSocial";
import _brasil_gerador_cartao_credito from "@/components/tools/brasil/GeradorCartaoCredito";
import _brasil_gerador_cep from "@/components/tools/brasil/GeradorCep";
import _brasil_gerador_certidoes from "@/components/tools/brasil/GeradorCertidoes";
import _brasil_gerador_cnh from "@/components/tools/brasil/GeradorCnh";
import _brasil_gerador_cnpj from "@/components/tools/brasil/GeradorCnpj";
import _brasil_gerador_conta_bancaria from "@/components/tools/brasil/GeradorContaBancaria";
import _brasil_gerador_cpf from "@/components/tools/brasil/GeradorCpf";
import _brasil_gerador_empresas from "@/components/tools/brasil/GeradorEmpresas";
import _brasil_gerador_inscricao_estadual from "@/components/tools/brasil/GeradorInscricaoEstadual";
import _brasil_gerador_pessoas from "@/components/tools/brasil/GeradorPessoas";
import _brasil_gerador_pis_pasep from "@/components/tools/brasil/GeradorPisPasep";
import _brasil_gerador_placa_veiculos from "@/components/tools/brasil/GeradorPlacaVeiculos";
import _brasil_gerador_renavam from "@/components/tools/brasil/GeradorRenavam";
import _brasil_gerador_rg from "@/components/tools/brasil/GeradorRg";
import _brasil_gerador_titulo_eleitor from "@/components/tools/brasil/GeradorTituloEleitor";
import _brasil_gerador_veiculos from "@/components/tools/brasil/GeradorVeiculos";
import _brasil_pix_payload_qr from "@/components/tools/brasil/PixPayloadQr";
import _brasil_salario_liquido from "@/components/tools/brasil/SalarioLiquido";
import _brasil_simples_nacional from "@/components/tools/brasil/SimplesNacional";
import _brasil_validador_cartao_credito from "@/components/tools/brasil/ValidadorCartaoCredito";
import _brasil_validador_certidoes from "@/components/tools/brasil/ValidadorCertidoes";
import _brasil_validador_chave_nfe from "@/components/tools/brasil/ValidadorChaveNfe";
import _brasil_validador_cnh from "@/components/tools/brasil/ValidadorCnh";
import _brasil_validador_cnpj from "@/components/tools/brasil/ValidadorCnpj";
import _brasil_validador_conta_bancaria from "@/components/tools/brasil/ValidadorContaBancaria";
import _brasil_validador_cpf from "@/components/tools/brasil/ValidadorCpf";
import _brasil_validador_inscricao_estadual from "@/components/tools/brasil/ValidadorInscricaoEstadual";
import _brasil_validador_pis_pasep from "@/components/tools/brasil/ValidadorPisPasep";
import _brasil_validador_placa_mercosul from "@/components/tools/brasil/ValidadorPlacaMercosul";
import _brasil_validador_renavam from "@/components/tools/brasil/ValidadorRenavam";
import _brasil_validador_rg from "@/components/tools/brasil/ValidadorRg";
import _brasil_validador_titulo_eleitor from "@/components/tools/brasil/ValidadorTituloEleitor";
import _matematica_area_circulo from "@/components/tools/matematica/AreaCirculo";
import _matematica_area_coroa_circular from "@/components/tools/matematica/AreaCoroaCircular";
import _matematica_area_elipse from "@/components/tools/matematica/AreaElipse";
import _matematica_area_hexagono from "@/components/tools/matematica/AreaHexagono";
import _matematica_area_losango from "@/components/tools/matematica/AreaLosango";
import _matematica_area_paralelogramo from "@/components/tools/matematica/AreaParalelogramo";
import _matematica_area_pentagono from "@/components/tools/matematica/AreaPentagono";
import _matematica_area_poligono_regular from "@/components/tools/matematica/AreaPoligonoRegular";
import _matematica_area_quadrado from "@/components/tools/matematica/AreaQuadrado";
import _matematica_area_retangulo from "@/components/tools/matematica/AreaRetangulo";
import _matematica_area_setor_circular from "@/components/tools/matematica/AreaSetorCircular";
import _matematica_area_trapezio from "@/components/tools/matematica/AreaTrapezio";
import _matematica_area_triangulo from "@/components/tools/matematica/AreaTriangulo";
import _matematica_calculadora_porcentagem from "@/components/tools/matematica/CalculadoraPorcentagem";
import _matematica_conversor_numeros_romanos from "@/components/tools/matematica/ConversorNumerosRomanos";
import _matematica_fatorar_numero from "@/components/tools/matematica/FatorarNumero";
import _matematica_mdc from "@/components/tools/matematica/Mdc";
import _matematica_mmc from "@/components/tools/matematica/Mmc";
import _matematica_regra_de_3_simples from "@/components/tools/matematica/RegraDe3Simples";

export const islandByKey: Record<string, ComponentType> = {
  "brasil/boleto-linha-digitavel": _brasil_boleto_linha_digitavel,
  "brasil/calculadora-clt": _brasil_calculadora_clt,
  "brasil/calculadora-fgts": _brasil_calculadora_fgts,
  "brasil/calculadora-rescisao": _brasil_calculadora_rescisao,
  "brasil/calculo-ferias": _brasil_calculo_ferias,
  "brasil/cnpj-alfanumerico": _brasil_cnpj_alfanumerico,
  "brasil/consulta-cep": _brasil_consulta_cep,
  "brasil/consulta-numero-banco": _brasil_consulta_numero_banco,
  "brasil/contrato-social": _brasil_contrato_social,
  "brasil/gerador-cartao-credito": _brasil_gerador_cartao_credito,
  "brasil/gerador-cep": _brasil_gerador_cep,
  "brasil/gerador-certidoes": _brasil_gerador_certidoes,
  "brasil/gerador-cnh": _brasil_gerador_cnh,
  "brasil/gerador-cnpj": _brasil_gerador_cnpj,
  "brasil/gerador-conta-bancaria": _brasil_gerador_conta_bancaria,
  "brasil/gerador-cpf": _brasil_gerador_cpf,
  "brasil/gerador-empresas": _brasil_gerador_empresas,
  "brasil/gerador-inscricao-estadual": _brasil_gerador_inscricao_estadual,
  "brasil/gerador-pessoas": _brasil_gerador_pessoas,
  "brasil/gerador-pis-pasep": _brasil_gerador_pis_pasep,
  "brasil/gerador-placa-veiculos": _brasil_gerador_placa_veiculos,
  "brasil/gerador-renavam": _brasil_gerador_renavam,
  "brasil/gerador-rg": _brasil_gerador_rg,
  "brasil/gerador-titulo-eleitor": _brasil_gerador_titulo_eleitor,
  "brasil/gerador-veiculos": _brasil_gerador_veiculos,
  "brasil/pix-payload-qr": _brasil_pix_payload_qr,
  "brasil/salario-liquido": _brasil_salario_liquido,
  "brasil/simples-nacional": _brasil_simples_nacional,
  "brasil/validador-cartao-credito": _brasil_validador_cartao_credito,
  "brasil/validador-certidoes": _brasil_validador_certidoes,
  "brasil/validador-chave-nfe": _brasil_validador_chave_nfe,
  "brasil/validador-cnh": _brasil_validador_cnh,
  "brasil/validador-cnpj": _brasil_validador_cnpj,
  "brasil/validador-conta-bancaria": _brasil_validador_conta_bancaria,
  "brasil/validador-cpf": _brasil_validador_cpf,
  "brasil/validador-inscricao-estadual": _brasil_validador_inscricao_estadual,
  "brasil/validador-pis-pasep": _brasil_validador_pis_pasep,
  "brasil/validador-placa-mercosul": _brasil_validador_placa_mercosul,
  "brasil/validador-renavam": _brasil_validador_renavam,
  "brasil/validador-rg": _brasil_validador_rg,
  "brasil/validador-titulo-eleitor": _brasil_validador_titulo_eleitor,
  "matematica/area-circulo": _matematica_area_circulo,
  "matematica/area-coroa-circular": _matematica_area_coroa_circular,
  "matematica/area-elipse": _matematica_area_elipse,
  "matematica/area-hexagono": _matematica_area_hexagono,
  "matematica/area-losango": _matematica_area_losango,
  "matematica/area-paralelogramo": _matematica_area_paralelogramo,
  "matematica/area-pentagono": _matematica_area_pentagono,
  "matematica/area-poligono-regular": _matematica_area_poligono_regular,
  "matematica/area-quadrado": _matematica_area_quadrado,
  "matematica/area-retangulo": _matematica_area_retangulo,
  "matematica/area-setor-circular": _matematica_area_setor_circular,
  "matematica/area-trapezio": _matematica_area_trapezio,
  "matematica/area-triangulo": _matematica_area_triangulo,
  "matematica/calculadora-porcentagem": _matematica_calculadora_porcentagem,
  "matematica/conversor-numeros-romanos": _matematica_conversor_numeros_romanos,
  "matematica/fatorar-numero": _matematica_fatorar_numero,
  "matematica/mdc": _matematica_mdc,
  "matematica/mmc": _matematica_mmc,
  "matematica/regra-de-3-simples": _matematica_regra_de_3_simples,
};
