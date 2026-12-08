#!/usr/bin/env python3
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
imports = []
entries = []

for ts in sorted(ROOT.glob("src/tools/**/*.ts")):
    if ts.name in ("index.ts", "types.ts", "define.ts", "island-imports.ts"):
        continue
    if "island:" not in ts.read_text(encoding="utf-8"):
        continue
    category = ts.parent.name
    slug = ts.stem
    comp = "".join(part.capitalize() for part in slug.split("-"))
    var = f"_{category}_{slug.replace('-', '_')}"
    module = f"@/components/tools/{category}/{comp}"
    imports.append(f'import {var} from "{module}";')
    entries.append(f'  "{category}/{slug}": {var},')

body = "import type { ComponentType } from \"react\";\n\n"
body += "\n".join(imports)
body += "\n\nexport const islandByKey: Record<string, ComponentType> = {\n"
body += "\n".join(entries)
body += "\n};\n"

(ROOT / "src/tools/island-imports.ts").write_text(body, encoding="utf-8")
print(f"Wrote {len(entries)} static island imports")