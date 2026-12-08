#!/usr/bin/env python3
"""Generate registry entries and React islands for Brasil + Matemática tools."""
from __future__ import annotations

import os
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

BASE_DEPS = [
    "Foundation: Astro + TypeScript + Tailwind no Cloudflare Pages",
    "Foundation: Design system",
    "Foundation: shadcn/ui no Astro + React islands",
    "Foundation: Primitivos shadcn (Button, Input, Textarea, Select, Dialog, Tabs, Card, Dropzone)",
    "Foundation: i18n pt-BR",
    "Platform: App shell",
    "Platform: Tool registry",
    "Platform: Template de página de ferramenta",
    "Platform: Busca de ferramentas",
]


def slugify(title: str) -> str:
    s = title.lower()
    s = re.sub(r"[^a-z0-9]+", "-", s)
    return s.strip("-")


def pascal(slug: str) -> str:
    return "".join(p.capitalize() for p in slug.split("-"))


def source_map(s: str) -> str:
    return {
        "4devs": "4devs",
        "brasil-extra": "brasil-extra",
        "brasil extra": "brasil-extra",
    }[s]


def write(path: Path, content: str) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(content, encoding="utf-8")


BRASIL_TOOLS = [
    # P0 extras first
    ("pix-payload-qr", "PIX: payload e QR (BR Code)", "brasil-extra", "p0", "pix", True),
    ("boleto-linha-digitavel", "Boleto: linha digitável e código de barras", "brasil-extra", "p0", "boleto", True),
    ("gerador-cpf", "Gerador de CPF", "4devs", "p0", "gerador-cpf", True),
    ("validador-cpf", "Validador de CPF", "4devs", "p0", "validador-cpf", False),
    ("gerador-cnpj", "Gerador de CNPJ", "4devs", "p0", "gerador-cnpj", True),
    ("validador-cnpj", "Validador de CNPJ", "4devs", "p0", "validador-cnpj", False),
    ("cnpj-alfanumerico", "CNPJ alfanumérico (IN RFB 2.229/2024)", "brasil-extra", "p0", "cnpj-alfanumerico", True),
    ("gerador-rg", "Gerador de RG", "4devs", "p0", "gerador-rg", True),
    ("validador-rg", "Validador de RG", "4devs", "p0", "validador-rg", False),
    ("gerador-cnh", "Gerador de CNH", "4devs", "p0", "gerador-cnh", True),
    ("validador-cnh", "Validador de CNH", "4devs", "p0", "validador-cnh", False),
    ("gerador-pis-pasep", "Gerador de PIS/PASEP", "4devs", "p0", "gerador-pis", True),
    ("validador-pis-pasep", "Validador de PIS/PASEP", "4devs", "p0", "validador-pis", False),
    ("gerador-titulo-eleitor", "Gerador de Título de Eleitor", "4devs", "p0", "gerador-titulo", True),
    ("validador-titulo-eleitor", "Validador de Título de Eleitor", "4devs", "p0", "validador-titulo", False),
    ("gerador-certidoes", "Gerador de certidões", "4devs", "p0", "gerador-certidao", True),
    ("validador-certidoes", "Validador de certidões", "4devs", "p0", "validador-certidao", False),
    ("gerador-inscricao-estadual", "Gerador de Inscrição Estadual", "4devs", "p0", "gerador-ie", True),
    ("validador-inscricao-estadual", "Validador de Inscrição Estadual", "4devs", "p0", "validador-ie", False),
    ("gerador-empresas", "Gerador de empresas", "4devs", "p0", "gerador-empresa", True),
    ("gerador-conta-bancaria", "Gerador de conta bancária", "4devs", "p0", "gerador-conta", True),
    ("validador-conta-bancaria", "Validador de conta bancária", "4devs", "p0", "validador-conta", False),
    ("consulta-numero-banco", "Consulta número do banco", "4devs", "p0", "consulta-banco", False),
    ("gerador-placa-veiculos", "Gerador de placa de veículos", "4devs", "p0", "gerador-placa", True),
    ("validador-placa-mercosul", "Validador de placa Mercosul", "brasil-extra", "p0", "validador-placa", False),
    ("gerador-renavam", "Gerador de RENAVAM", "4devs", "p0", "gerador-renavam", True),
    ("validador-renavam", "Validador de RENAVAM", "4devs", "p0", "validador-renavam", False),
    ("gerador-veiculos", "Gerador de veículos", "4devs", "p0", "gerador-veiculo", True),
    ("calculo-ferias", "Cálculo de férias", "4devs", "p0", "ferias", False),
    ("calculadora-rescisao", "Calculadora de rescisão de contrato", "4devs", "p0", "rescisao", False),
    ("calculadora-clt", "Calculadora CLT", "brasil-extra", "p0", "clt", False),
    ("calculadora-fgts", "Calculadora FGTS", "brasil-extra", "p0", "fgts", False),
    ("salario-liquido", "Salário líquido", "brasil-extra", "p0", "salario-liquido", False),
    ("simples-nacional", "Simples Nacional (estimativa)", "brasil-extra", "p0", "simples-nacional", False),
    ("consulta-cep", "Consulta CEP (mock + formatação)", "brasil-extra", "p0", "consulta-cep", False),
    ("gerador-cep", "Gerador de CEP", "4devs", "p0", "gerador-cep", True),
    ("contrato-social", "Contrato social: placeholders", "brasil-extra", "p0", "contrato-social", False),
    ("validador-chave-nfe", "Validador de chave de NF-e", "brasil-extra", "p0", "validador-nfe", False),
    ("gerador-cartao-credito", "Gerador de cartão de crédito", "4devs", "p0", "gerador-cartao", True),
    ("validador-cartao-credito", "Validador de cartão de crédito", "4devs", "p0", "validador-cartao", False),
    ("gerador-pessoas", "Gerador de pessoas", "4devs", "p0", "gerador-pessoa", True),
]

MATH_TOOLS = [
    ("calculadora-porcentagem", "Calculadora de porcentagem", "p1", "porcentagem"),
    ("conversor-numeros-romanos", "Conversor de números romanos", "p1", "romanos"),
    ("mdc", "MDC", "p1", "mdc"),
    ("mmc", "MMC", "p1", "mmc"),
    ("regra-de-3-simples", "Regra de 3 simples", "p1", "regra-tres"),
    ("fatorar-numero", "Fatorar número", "p2", "fatorar"),
    ("area-circulo", "Área do círculo", "p2", "area-circulo"),
    ("area-quadrado", "Área do quadrado", "p2", "area-quadrado"),
    ("area-retangulo", "Área do retângulo", "p2", "area-retangulo"),
    ("area-triangulo", "Área do triângulo", "p2", "area-triangulo"),
    ("area-trapezio", "Área do trapézio", "p2", "area-trapezio"),
    ("area-paralelogramo", "Área do paralelogramo", "p2", "area-paralelogramo"),
    ("area-losango", "Área do losango", "p2", "area-losango"),
    ("area-elipse", "Área da elipse", "p2", "area-elipse"),
    ("area-hexagono", "Área do hexágono", "p2", "area-hexagono"),
    ("area-pentagono", "Área do pentágono", "p2", "area-pentagono"),
    ("area-poligono-regular", "Área do polígono regular", "p2", "area-poligono"),
    ("area-coroa-circular", "Área da coroa circular", "p2", "area-coroa"),
    ("area-setor-circular", "Área do setor circular", "p2", "area-setor"),
]


def tool_ts(
    slug: str,
    category: str,
    title: str,
    description: str,
    keywords: list[str],
    source: str,
    priority: str,
    depends: list[str],
    island_import: str,
    featured: bool = False,
) -> str:
    const = re.sub(r"[^a-zA-Z0-9]", "_", slug)
    deps = ",\n    ".join(f'"{d}"' for d in depends)
    kw = ", ".join(f'"{k}"' for k in keywords)
    feat = "\n  featured: true," if featured else ""
    return f'''import {{ defineTool }} from "../define";

export const tool_{const} = defineTool({{
  slug: "{slug}",
  category: "{category}",
  title: "{title}",
  description:
    "{description}",
  keywords: [{kw}],
  source: "{source}",
  priority: "{priority}",
  dependsOn: [
    {deps}
  ],{feat}
  island: () => import("{island_import}"),
}});
'''


def main() -> None:
    br_imports: list[str] = []
    br_exports: list[str] = []
    for slug, title, src, pri, kind, featured in BRASIL_TOOLS:
        const = re.sub(r"[^a-zA-Z0-9]", "_", slug)
        desc = f"{title} no navegador, sem enviar dados a um servidor."
        keys = [slug.split("-")[0], "brasil", title.split()[0].lower()]
        deps = BASE_DEPS + ["Categoria: Brasil"]
        island = f"@/components/tools/brasil/{pascal(slug)}"
        write(
            ROOT / f"src/tools/brasil/{slug}.ts",
            tool_ts(slug, "brasil", title, desc, keys, source_map(src), pri, deps, island, featured),
        )
        write(
            ROOT / f"src/components/tools/brasil/{pascal(slug)}.tsx",
            f'export {{ default }} from "./kinds/{kind}";\n',
        )
        br_imports.append(f'import {{ tool_{const} }} from "./brasil/{slug}";')
        br_exports.append(f"  tool_{const},")

    mt_imports: list[str] = []
    mt_exports: list[str] = []
    for slug, title, pri, kind in MATH_TOOLS:
        const = re.sub(r"[^a-zA-Z0-9]", "_", slug)
        desc = f"{title} calculado localmente no navegador."
        keys = ["matemática", "matematica", slug.replace("-", " ")]
        deps = BASE_DEPS + ["Categoria: Matemática"]
        island = f"@/components/tools/matematica/{pascal(slug)}"
        write(
            ROOT / f"src/tools/matematica/{slug}.ts",
            tool_ts(slug, "matematica", title, desc, keys, "4devs", pri, deps, island),
        )
        write(
            ROOT / f"src/components/tools/matematica/{pascal(slug)}.tsx",
            f'export {{ default }} from "./kinds/{kind}";\n',
        )
        mt_imports.append(f'import {{ tool_{const} }} from "./matematica/{slug}";')
        mt_exports.append(f"  tool_{const},")

    index = (
        'import type { ToolDefinition } from "./types";\n\n'
        + "\n".join(br_imports)
        + "\n"
        + "\n".join(mt_imports)
        + "\n\nexport const tools: ToolDefinition[] = [\n"
        + "\n".join(br_exports + mt_exports)
        + "\n];\n"
    )
    write(ROOT / "src/tools/index.ts", index)
    print(f"Generated {len(BRASIL_TOOLS)} Brasil + {len(MATH_TOOLS)} Matemática tools")


if __name__ == "__main__":
    main()