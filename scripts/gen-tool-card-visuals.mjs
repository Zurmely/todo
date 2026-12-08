#!/usr/bin/env node
/**
 * Generates Lucide mark glyphs, slug→mark map, and optional cardTitle patches.
 * Run: node scripts/gen-tool-card-visuals.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { icons } from "lucide-react";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));

/** Authoritative slug → Lucide icon (homepage / Brasil highlights). */
const SLUG_MARK_OVERRIDES = {
  "pix-payload-qr": "QrCode",
  "boleto-linha-digitavel": "Receipt",
  "gerador-cpf": "Fingerprint",
  "gerador-cnpj": "Building2",
  "validador-cpf": "ScanLine",
  "validador-cnpj": "Landmark",
};

const MATEMATICA_MARKS = {
  "area-circulo": "circle",
  "area-quadrado": "square",
  "area-retangulo": "rectangle",
  "area-triangulo": "triangle",
  "area-trapezio": "trapezoid",
  "area-paralelogramo": "parallelogram",
  "area-losango": "rhombus",
  "area-elipse": "ellipse",
  "area-hexagono": "hexagon",
  "area-pentagono": "pentagon",
  "area-poligono-regular": "polygon",
  "area-coroa-circular": "annulus",
  "area-setor-circular": "sector",
  "calculadora-porcentagem": "percent",
  "conversor-numeros-romanos": "roman",
  "fatorar-numero": "factors",
  mdc: "gcd",
  mmc: "lcm",
  "regra-de-3-simples": "proportion",
  "resto-divisao": "remainder",
};

const SLUG_ICON_HINTS = [
  [/cpf|pessoa/i, "Fingerprint"],
  [/cnpj|empresa|contrato|simples/i, "Building2"],
  [/cep|endereco/i, "MapPin"],
  [/pix|qr|boleto|banco|conta|cartao/i, "Wallet"],
  [/placa|veiculo|renavam|cnh/i, "Car"],
  [/rg|titulo|certidoe|pis/i, "IdCard"],
  [/nfe|chave/i, "FileKey2"],
  [/ferias|rescisao|clt|fgts|salario/i, "Calculator"],
  [/validador|valid/i, "BadgeCheck"],
  [/gerador|generate/i, "Sparkles"],
  [/merge|unir|junt/i, "Combine"],
  [/split|divid|extrair|excluir|delete/i, "Scissors"],
  [/compress/i, "Shrink"],
  [/watermark|marca/i, "Stamp"],
  [/password|senha|protect|unlock/i, "Lock"],
  [/rotate|girar/i, "RotateCw"],
  [/crop|recort/i, "Crop"],
  [/resize|redimension/i, "Scaling"],
  [/pdf-to-|to-pdf|html-to|markdown|word-to|powerpoint/i, "FileInput"],
  [/compare|compar/i, "GitCompare"],
  [/metadata|metadad|exif|font/i, "ScanSearch"],
  [/viewer|visualiz/i, "Eye"],
  [/sign|assin/i, "PenLine"],
  [/hash|sha|crc/i, "Hash"],
  [/jwt|totp|token/i, "KeyRound"],
  [/regex/i, "Regex"],
  [/json|yaml|xml|sql|html|css/i, "Braces"],
  [/url|utm|curl|fetch|http/i, "Globe"],
  [/git|github/i, "GitBranch"],
  [/ip|cidr|subnet|network/i, "Network"],
  [/uuid|nanoid|random/i, "Dices"],
  [/base64|hex|binary|ascii|unicode|encode|decode|codec/i, "Binary"],
  [/blur|sharpen|grayscale|sepia|invert|effect|filter|vignette|noise|grain|emboss|edge|sketch|pixel|duotone|halftone|solarize|threshold|posterize|gamma|hue/i, "Wand2"],
  [/mockup|browser|phone|laptop/i, "MonitorSmartphone"],
  [/batch|lote/i, "Layers"],
  [/gif/i, "Clapperboard"],
  [/ico|favicon|icon/i, "AppWindow"],
  [/palette|color/i, "Palette"],
  [/ascii|sketch/i, "Type"],
  [/compress|optim/i, "Minimize2"],
  [/resize|dimensions|dpi/i, "Ruler"],
  [/watermark|meme|text-to-image/i, "Type"],
  [/background|remove-bg/i, "Eraser"],
];

const POOL = [
  "Activity",
  "AlarmClock",
  "Anchor",
  "Archive",
  "ArrowLeftRight",
  "Award",
  "Banknote",
  "BarChart3",
  "Bell",
  "Bike",
  "BookOpen",
  "Bookmark",
  "Bot",
  "Box",
  "Briefcase",
  "Brush",
  "Bug",
  "Cable",
  "Calendar",
  "Camera",
  "Castle",
  "ChartPie",
  "Check",
  "ChevronRight",
  "CircleDot",
  "Clipboard",
  "Clock",
  "Cloud",
  "Code",
  "Coffee",
  "Coins",
  "Compass",
  "Cone",
  "Contact",
  "Container",
  "Cookie",
  "Copy",
  "Cpu",
  "CreditCard",
  "Crosshair",
  "Crown",
  "Database",
  "Diamond",
  "Disc",
  "Dna",
  "Download",
  "Droplet",
  "Drum",
  "Ear",
  "Edit",
  "Egg",
  "Factory",
  "Fan",
  "Feather",
  "File",
  "FileAudio",
  "FileCode",
  "FileImage",
  "FileJson",
  "FilePlus",
  "FileSearch",
  "FileSpreadsheet",
  "FileSymlink",
  "FileText",
  "FileType",
  "FileVideo",
  "Files",
  "Film",
  "Filter",
  "Flag",
  "Flame",
  "Flashlight",
  "FlaskConical",
  "Flower",
  "Folder",
  "Footprints",
  "Frown",
  "Fuel",
  "Gamepad2",
  "Gauge",
  "Gem",
  "Gift",
  "Glasses",
  "GraduationCap",
  "Grape",
  "Grid2x2",
  "Grip",
  "Hammer",
  "Hand",
  "HardDrive",
  "Heart",
  "HelpCircle",
  "Highlighter",
  "History",
  "Home",
  "Hourglass",
  "Image",
  "Images",
  "Import",
  "Infinity",
  "Info",
  "InspectionPanel",
  "Kanban",
  "Key",
  "Keyboard",
  "Lamp",
  "Landmark",
  "Languages",
  "Laptop",
  "Leaf",
  "Library",
  "LifeBuoy",
  "Lightbulb",
  "Link",
  "List",
  "Loader",
  "Locate",
  "LockOpen",
  "LogIn",
  "Mail",
  "Map",
  "Maximize",
  "Megaphone",
  "MessageSquare",
  "Mic",
  "Microscope",
  "Mountain",
  "Mouse",
  "Move",
  "Music",
  "Navigation",
  "Newspaper",
  "Notebook",
  "Nut",
  "Package",
  "Paintbrush",
  "Paperclip",
  "Pause",
  "Pencil",
  "Percent",
  "Phone",
  "Pi",
  "Pickaxe",
  "PictureInPicture",
  "PieChart",
  "PiggyBank",
  "Pin",
  "Pipette",
  "Plane",
  "Play",
  "Plug",
  "Plus",
  "Pocket",
  "Podcast",
  "Pointer",
  "Power",
  "Printer",
  "Puzzle",
  "Quote",
  "Radio",
  "Receipt",
  "Recycle",
  "RefreshCw",
  "Repeat",
  "Replace",
  "Reply",
  "Rocket",
  "Route",
  "Rss",
  "Save",
  "Scale",
  "School",
  "Search",
  "Send",
  "Server",
  "Settings",
  "Shapes",
  "Share",
  "Sheet",
  "Shield",
  "Ship",
  "Shirt",
  "ShoppingBag",
  "Shovel",
  "Shuffle",
  "Sigma",
  "Signpost",
  "Siren",
  "SkipForward",
  "Skull",
  "SlidersHorizontal",
  "Smartphone",
  "Smile",
  "Snowflake",
  "Sofa",
  "SortAsc",
  "Sparkle",
  "Speaker",
  "Spline",
  "Sprout",
  "Square",
  "SquareStack",
  "Star",
  "Sticker",
  "Store",
  "StretchHorizontal",
  "Subtitles",
  "Sun",
  "Sunrise",
  "SwatchBook",
  "SwitchCamera",
  "Swords",
  "Syringe",
  "Table",
  "Tablet",
  "Tag",
  "Target",
  "Telescope",
  "Terminal",
  "Text",
  "TextCursor",
  "Thermometer",
  "ThumbsUp",
  "Ticket",
  "Timer",
  "ToggleLeft",
  "Touchpad",
  "TowerControl",
  "ToyBrick",
  "Train",
  "Trash",
  "TreeDeciduous",
  "TrendingUp",
  "Triangle",
  "Trophy",
  "Truck",
  "Tv",
  "Umbrella",
  "Underline",
  "Undo",
  "Unplug",
  "Upload",
  "Usb",
  "User",
  "Users",
  "Utensils",
  "Vault",
  "Vibrate",
  "Video",
  "Voicemail",
  "Volume",
  "WalletCards",
  "Warehouse",
  "Watch",
  "Waves",
  "Webhook",
  "Weight",
  "Wifi",
  "Wind",
  "Wrench",
  "Zap",
  "ZoomIn",
];

function listSlugsFromDir(dir, ext = ".ts") {
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(ext) && f !== "index.ts" && f !== "define.ts" && f !== "kinds.ts" && f !== "bundle.ts")
    .map((f) => f.replace(ext, ""));
}

function listPdfSlugs() {
  const dir = path.join(root, "src/tools/pdf/entries");
  return listSlugsFromDir(dir);
}

function listDevSlugs() {
  const raw = JSON.parse(fs.readFileSync(path.join(root, "scripts/desenvolvedor-slugs.json"), "utf8"));
  return [...new Set(Object.values(raw))];
}

function hashSlug(slug) {
  let h = 0;
  for (let i = 0; i < slug.length; i++) h = (h * 31 + slug.charCodeAt(i)) >>> 0;
  return h;
}

function pickIcon(slug, category, usedInCategory) {
  for (const [re, icon] of SLUG_ICON_HINTS) {
    if (re.test(slug) && icons[icon] && !usedInCategory.has(icon)) {
      return icon;
    }
  }
  for (let i = 0; i < POOL.length; i++) {
    const icon = POOL[(hashSlug(slug) + i) % POOL.length];
    if (icons[icon] && !usedInCategory.has(icon)) return icon;
  }
  for (const name of Object.keys(icons)) {
    if (!usedInCategory.has(name)) return name;
  }
  return "Circle";
}

function pathsForIcon(iconName) {
  const Icon = icons[iconName];
  if (!Icon) return ["M12 3v18M3 12h18"];
  const html = renderToStaticMarkup(
    React.createElement(Icon, { size: 24, strokeWidth: 1.75, "aria-hidden": true }),
  );
  const paths = [...html.matchAll(/<path d="([^"]+)"/g)].map((m) => m[1]);
  return paths.length ? paths : ["M12 3v18M3 12h18"];
}

function collectTools() {
  const groups = {
    matematica: Object.keys(MATEMATICA_MARKS),
    brasil: listSlugsFromDir(path.join(root, "src/tools/brasil")),
    pdf: listPdfSlugs(),
    imagens: listSlugsFromDir(path.join(root, "src/tools/imagens")),
    desenvolvedor: listDevSlugs(),
  };
  return groups;
}

function generate() {
  const groups = collectTools();
  const marksBySlug = { ...MATEMATICA_MARKS };
  const lucideGlyphs = {};
  const usedIcons = new Set();

  for (const [category, slugs] of Object.entries(groups)) {
    if (category === "matematica") continue;
    const usedInCategory = new Set();
    for (const slug of slugs.sort()) {
      const icon =
        SLUG_MARK_OVERRIDES[slug] ??
        pickIcon(slug, category, usedInCategory);
      usedInCategory.add(icon);
      usedIcons.add(icon);
      marksBySlug[slug] = icon;
      if (!lucideGlyphs[icon]) {
        lucideGlyphs[icon] = pathsForIcon(icon);
      }
    }
  }

  const marksPath = path.join(root, "src/lib/tool-cards/marks-by-slug.generated.ts");
  const glyphPath = path.join(root, "src/lib/tool-cards/lucide-glyphs.generated.ts");

  const marksBody = Object.entries(marksBySlug)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([slug, mark]) => `  ${JSON.stringify(slug)}: ${JSON.stringify(mark)},`)
    .join("\n");

  fs.writeFileSync(
    marksPath,
    `/** Auto-generated by scripts/gen-tool-card-visuals.mjs — do not edit. */\nimport type { ToolCardMarkId } from "./types";\n\nexport const marksBySlug: Record<string, ToolCardMarkId> = {\n${marksBody}\n};\n`,
  );

  const glyphBody = Object.entries(lucideGlyphs)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([icon, paths]) => `  ${JSON.stringify(icon)}: ${JSON.stringify(paths)},`)
    .join("\n");

  fs.writeFileSync(
    glyphPath,
    `/** Auto-generated by scripts/gen-tool-card-visuals.mjs — do not edit. */\nexport const lucideMarkGlyphs = {\n${glyphBody}\n} as Record<string, readonly string[]>;\n`,
  );

  console.log(
    `Generated ${Object.keys(marksBySlug).length} slug marks and ${Object.keys(lucideGlyphs).length} Lucide glyphs.`,
  );
}

generate();