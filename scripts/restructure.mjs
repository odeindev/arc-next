#!/usr/bin/env node
// scripts/restructure.mjs
//
// Переносит файлы проекта в новую структуру (features/ + shared/) и сам правит все импорты.
// Запуск из корня проекта:   node scripts/restructure.mjs <a|b|c|d> [--dry]
//   a — shared/        (общие UI-компоненты, удаление "бочек" index.ts)
//   b — features/auth + features/account
//   c — features/shop  (магазин, корзина, каталог)
//   d — features/home + features/info, удаление пустых папок
// --dry показывает план и ничего не меняет. Скрипт меняет только пути файлов и строки импортов.
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const root = process.cwd();
const step = process.argv[2];
const dry = process.argv.includes("--dry");

// ---------------------------------------------------------------- план переноса
const STEPS = {
  a: {
    moves: {
      "components/shared/ui/button.tsx": "shared/ui/button.tsx",
      "components/shared/ui/container.tsx": "shared/ui/container.tsx",
      "components/shared/modal.tsx": "shared/ui/modal.tsx",
      "components/shared/error-section.tsx": "shared/ui/error-section.tsx",
      "components/shared/lib/utils.ts": "shared/lib/utils.ts",
      "components/shared/ui/content-section.tsx": "shared/ui/content-section.tsx",
      "components/shared/ui/section-header.tsx": "shared/ui/section-header.tsx",
    },
    dissolve: ["components/shared/index.ts", "components/shared/ui/index.ts"],
  },
  b: {
    moves: {
      "components/features/auth/api/auth-api.ts": "features/auth/auth-api.ts",
      "components/features/auth/model/schemas.ts": "features/auth/schemas.ts",
      "components/features/auth/model/types.ts": "features/auth/types.ts",
      "components/features/auth/ui/login-form/login-form.tsx": "features/auth/login-form.tsx",
      "components/features/auth/ui/login-form/use-login-form.ts": "features/auth/use-login-form.ts",
      "components/features/auth/ui/registration-form/registration-form.tsx": "features/auth/registration-form.tsx",
      "components/features/auth/ui/registration-form/use-registration-form.ts": "features/auth/use-registration-form.ts",
      "components/features/auth/ui/verification-form/verification-form.tsx": "features/auth/verification-form.tsx",
      "components/features/auth/ui/verification-form/use-verification-form.ts": "features/auth/use-verification-form.ts",
      "components/features/auth/ui/password-reset-form/password-reset-form.tsx": "features/auth/password-reset-form.tsx",
      "components/features/auth/ui/password-reset-form/use-password-reset-form.ts": "features/auth/use-password-reset-form.ts",
      "components/features/auth/ui/new-password-form/new-password-form.tsx": "features/auth/new-password-form.tsx",
      "components/features/auth/ui/new-password-form/use-new-password-form.ts": "features/auth/use-new-password-form.ts",
      "components/widgets/auth-modal/ui/auth-modal.tsx": "features/auth/auth-modal.tsx",
      "components/widgets/auth-modal/model/use-auth-modal.ts": "features/auth/use-auth-modal.ts",
      "components/entities/user/ui/user-profile.tsx": "features/account/user-profile.tsx",
      "components/features/minecraft-link/ui/minecraft-link-card.tsx": "features/account/minecraft-link-card.tsx",
    },
    dissolve: ["components/features/auth/index.ts", "components/widgets/auth-modal/index.ts"],
  },
  c: {
    moves: {
      "components/pages/shop-page.tsx": "features/shop/shop-page.tsx",
      "components/pages/cart-page.tsx": "features/shop/cart-page.tsx",
      "components/entities/product/ui/product-card.tsx": "features/shop/components/product-card.tsx",
      "components/entities/product/ui/product-modal.tsx": "features/shop/components/product-modal.tsx",
      "components/entities/cart/ui/cart-item.tsx": "features/shop/components/cart-item.tsx",
      "components/entities/cart/ui/duration-select.tsx": "features/shop/components/duration-select.tsx",
      "components/widgets/cart/cart-empty.tsx": "features/shop/components/cart-empty.tsx",
      "components/widgets/cart/cart-list.tsx": "features/shop/components/cart-list.tsx",
      "components/widgets/cart/cart-summary.tsx": "features/shop/components/cart-summary.tsx",
      "components/shared/quantity-input.tsx": "features/shop/components/quantity-input.tsx",
      "components/shared/dropdown-portal.tsx": "features/shop/components/dropdown-portal.tsx",
      "components/store/useCartStore.ts": "features/shop/use-cart-store.ts",
      "components/entities/cart/model/types.ts": "features/shop/types.ts",
      "components/entities/cart/model/duration.ts": "features/shop/duration.ts",
      "components/entities/cart/lib/calculations.ts": "features/shop/calculations.ts",
      "components/entities/cart/model/useCartCalculations.ts": "features/shop/use-cart-calculations.ts",
      "public/data/products.ts": "features/shop/catalog.ts",
    },
    dissolve: [],
  },
  d: {
    moves: {
      "components/widgets/hero/ui/hero-section.tsx": "features/home/hero/hero-section.tsx",
      "components/widgets/hero/ui/image-carousel.tsx": "features/home/hero/image-carousel.tsx",
      "components/widgets/hero/ui/particles-canvas.tsx": "features/home/hero/particles-canvas.tsx",
      "components/widgets/hero/ui/server-info-card.tsx": "features/home/hero/server-info-card.tsx",
      "components/widgets/hero/lib/image-preload.ts": "features/home/hero/image-preload.ts",
      "components/widgets/hero/lib/parallax.ts": "features/home/hero/parallax.ts",
      "components/widgets/hero/model/constants.ts": "features/home/hero/constants.ts",
      "components/widgets/hero/model/types.ts": "features/home/hero/types.ts",
      "public/images/index.ts": "features/home/hero/gallery-images.ts",
      "components/widgets/features/bonus-section.tsx": "features/home/bonus-section.tsx",
      "components/widgets/features/feature-card.tsx": "features/home/feature-card.tsx",
      "components/widgets/features/features-section.tsx": "features/home/features-section.tsx",
      "public/data/features.ts": "features/home/features-data.ts",
      "components/pages/faq-page.tsx": "features/info/faq-page.tsx",
      "components/pages/rules-page.tsx": "features/info/rules-page.tsx",
      "components/shared/ui/faq-item.tsx": "features/info/components/faq-item.tsx",
      "components/shared/ui/rule-item.tsx": "features/info/components/rule-item.tsx",
      "components/shared/ui/rule-section.tsx": "features/info/components/rule-section.tsx",
      "components/shared/ui/search-field.tsx": "features/info/components/search-field.tsx",
      "components/shared/ui/scroll-top-button.tsx": "features/info/components/scroll-top-button.tsx",
      "components/hooks/useDebounce.ts": "features/info/use-debounce.ts",
      "components/hooks/useScroll.ts": "features/info/use-scroll.ts",
    },
    dissolve: [],
  },
};

if (!STEPS[step]) {
  console.error("Использование: node scripts/restructure.mjs <a|b|c|d> [--dry]");
  process.exit(2);
}

// ---------------------------------------------------------------- вспомогательное
const SCAN_DIRS = ["app", "components", "features", "shared", "server", "prisma", "types"];
const CODE_EXT = [".ts", ".tsx"];
const toPosix = (p) => p.split(path.sep).join("/");

function walk(dir, out) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (["node_modules", ".next", "migrations"].includes(entry.name)) continue;
      walk(full, out);
    } else if (CODE_EXT.some((e) => entry.name.endsWith(e)) && !entry.name.endsWith(".d.ts")) {
      out.push(toPosix(path.relative(root, full)));
    }
  }
}
const files = [];
for (const d of SCAN_DIRS) walk(path.join(root, d), files);
// статические данные из public/ тоже участвуют в импортах
for (const extra of ["public/data/products.ts", "public/data/features.ts", "public/images/index.ts"]) {
  if (fs.existsSync(path.join(root, extra)) && !files.includes(extra)) files.push(extra);
}
const fileSet = new Set(files);

const stripExt = (p) => p.replace(/\.(tsx?|jsx?)$/, "");

function resolveSpec(from, spec) {
  let base;
  if (spec.startsWith("@/")) base = spec.slice(2);
  else if (spec.startsWith(".")) base = path.posix.normalize(path.posix.join(path.posix.dirname(from), spec));
  else return null;
  base = base.replace(/\/$/, "");
  for (const c of [base + ".ts", base + ".tsx", base + "/index.ts", base + "/index.tsx", base]) {
    if (fileSet.has(c)) return c;
  }
  return null;
}

// ---------------------------------------------------------------- проверка плана
const { moves, dissolve } = STEPS[step];
const activeMoves = {};
const skipped = [];
for (const [from, to] of Object.entries(moves)) {
  if (!fileSet.has(from)) {
    skipped.push(from);
    continue;
  }
  if (fs.existsSync(path.join(root, to))) {
    console.error(`Ошибка: файл назначения уже существует: ${to}`);
    process.exit(1);
  }
  activeMoves[from] = to;
}
const dissolved = dissolve.filter((f) => fileSet.has(f));

// "бочки": имя -> { target, original }
const barrelMap = {};
for (const barrel of dissolved) {
  const text = fs.readFileSync(path.join(root, barrel), "utf8");
  const exportRe = /export\s*\{([^}]*)\}\s*from\s*(['"])([^'"]+)\2\s*;?/g;
  const rest = text.replace(exportRe, "").replace(/\/\/.*$/gm, "").trim();
  if (rest) {
    console.error(`Ошибка: в ${barrel} есть что-то кроме строк "export { ... } from": ${rest.slice(0, 80)}`);
    process.exit(1);
  }
  barrelMap[barrel] = {};
  for (const m of text.matchAll(exportRe)) {
    const target = resolveSpec(barrel, m[3]);
    if (!target) {
      console.error(`Ошибка: ${barrel}: не найден файл для "${m[3]}"`);
      process.exit(1);
    }
    for (const part of m[1].split(",").map((s) => s.trim()).filter(Boolean)) {
      const [orig, alias] = part.split(/\s+as\s+/);
      barrelMap[barrel][(alias || orig).trim()] = { target, original: orig.trim() };
    }
  }
}

// ---------------------------------------------------------------- переписывание импортов
function newSpec(fromOld, spec, targetOld) {
  const fromNew = activeMoves[fromOld] ?? fromOld;
  const targetNew = activeMoves[targetOld] ?? targetOld;
  if (spec.startsWith("@/")) {
    let t = stripExt(targetNew);
    if (/\/index$/.test(t) && !/\/index$/.test(spec.replace(/\/$/, ""))) t = t.replace(/\/index$/, "");
    return "@/" + t;
  }
  let rel = path.posix.relative(path.posix.dirname(fromNew), stripExt(targetNew));
  if (!rel.startsWith(".")) rel = "./" + rel;
  return rel;
}

const importRe = /(\b(?:import|export)\b)([^'";]*?)\bfrom\s*(['"])([^'"]+)\3/g;
const sideEffectRe = /(\bimport\s*)(['"])([^'"]+)\2/g;
const dynamicRe = /(\bimport\s*\(\s*)(['"])([^'"]+)\2/g;

function rewriteFile(file, text) {
  let changed = false;
  let out = text.replace(importRe, (whole, kw, clause, quote, spec) => {
    const target = resolveSpec(file, spec);
    if (!target) return whole;
    if (barrelMap[target]) {
      const m = clause.match(/^\s*(type\s+)?\{([^}]*)\}\s*$/);
      if (!m) {
        console.error(`Ошибка: ${file}: импорт из бочки ${target} не в форме { ... }: ${whole.slice(0, 80)}`);
        process.exit(1);
      }
      const typePrefix = m[1] ? "type " : "";
      const groups = new Map();
      for (const part of m[2].split(",").map((s) => s.trim()).filter(Boolean)) {
        const [rawName, alias] = part.replace(/^type\s+/, "").split(/\s+as\s+/);
        const entry = barrelMap[target][rawName.trim()];
        if (!entry) {
          console.error(`Ошибка: ${file}: имя "${rawName}" не экспортируется из ${target}`);
          process.exit(1);
        }
        const piece = (entry.original === (alias || rawName).trim() ? entry.original : `${entry.original} as ${(alias || rawName).trim()}`);
        if (!groups.has(entry.target)) groups.set(entry.target, []);
        groups.get(entry.target).push(piece);
      }
      changed = true;
      return [...groups.entries()]
        .map(([t, names]) => `${kw} ${typePrefix}{ ${names.join(", ")} } from ${quote}${newSpec(file, spec, t)}${quote}`)
        .join(";\n");
    }
    const ns = newSpec(file, spec, target);
    if (ns === spec || (spec.endsWith("/") && ns + "/" === spec)) return whole;
    changed = true;
    return `${kw}${clause}from ${quote}${ns}${quote}`;
  });
  const simple = (re) => (whole, pre, quote, spec) => {
    const target = resolveSpec(file, spec);
    if (!target || barrelMap[target]) return whole;
    const ns = newSpec(file, spec, target);
    if (ns === spec) return whole;
    changed = true;
    return `${pre}${quote}${ns}${quote}`;
  };
  out = out.replace(sideEffectRe, simple(sideEffectRe)).replace(dynamicRe, simple(dynamicRe));
  return { text: out, changed };
}

// комментарий-«шапка» с путём файла в первых строках
function fixHeaderComment(text, oldPath, newPath) {
  const oldBase = path.posix.basename(oldPath);
  const lines = text.split("\n");
  for (let i = 0; i < Math.min(4, lines.length); i++) {
    const m = lines[i].match(/^\/\/\s*@?([\w\-./\[\]()]*?)([\w\-.\[\]]+\.(?:tsx?|mjs))\s*$/);
    if (m && m[2] === oldBase) {
      lines[i] = `// ${newPath}`;
      return lines.join("\n");
    }
  }
  return text;
}

// ---------------------------------------------------------------- применение
const newContents = {};
let editedCount = 0;
for (const file of files) {
  if (dissolved.includes(file)) continue;
  const original = fs.readFileSync(path.join(root, file), "utf8");
  const { text, changed } = rewriteFile(file, original);
  let final = text;
  if (activeMoves[file]) final = fixHeaderComment(final, file, activeMoves[file]);
  if (changed || final !== original || activeMoves[file]) {
    newContents[file] = final;
    if (final !== original) editedCount++;
  }
}

console.log(`Шаг ${step}: переносится файлов — ${Object.keys(activeMoves).length}, удаляется «бочек» — ${dissolved.length}, правятся импорты в файлах — ${editedCount}.`);
if (skipped.length) console.log(`Пропущено (нет в проекте): ${skipped.join(", ")}`);
if (dry) {
  for (const [a, b] of Object.entries(activeMoves)) console.log(`  ${a}  ->  ${b}`);
  for (const d of dissolved) console.log(`  удалить ${d}`);
  console.log("--dry: изменения не применялись.");
  process.exit(0);
}

let useGit = true;
try {
  execFileSync("git", ["rev-parse", "--is-inside-work-tree"], { cwd: root, stdio: "ignore" });
} catch {
  useGit = false;
  console.log("git не найден: файлы переносятся без git mv (история может не сохраниться).");
}

if (useGit && !process.argv.includes("--force")) {
  const dirty = execFileSync("git", ["status", "--porcelain", "--", ".", ":!scripts"], { cwd: root, encoding: "utf8" }).trim();
  if (dirty) {
    console.error("Есть незакоммиченные изменения. Сначала сделайте коммит (или git stash), затем запустите скрипт снова:\n" + dirty.split("\n").slice(0, 10).join("\n"));
    process.exit(1);
  }
}

for (const [from, to] of Object.entries(activeMoves)) {
  fs.mkdirSync(path.dirname(path.join(root, to)), { recursive: true });
  if (useGit) execFileSync("git", ["mv", from, to], { cwd: root });
  else fs.renameSync(path.join(root, from), path.join(root, to));
}
for (const [file, text] of Object.entries(newContents)) {
  fs.writeFileSync(path.join(root, activeMoves[file] ?? file), text);
}
for (const d of dissolved) {
  if (useGit) execFileSync("git", ["rm", "-f", "-q", d], { cwd: root });
  else fs.rmSync(path.join(root, d));
}

// пустые папки
function pruneEmpty(dir) {
  if (!fs.existsSync(dir)) return;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) if (e.isDirectory()) pruneEmpty(path.join(dir, e.name));
  if (fs.readdirSync(dir).length === 0) fs.rmdirSync(dir);
}
for (const d of ["components", "public/data", "public/images"]) {
  if (d === "public/images") continue; // в public/images лежат сами картинки
  pruneEmpty(path.join(root, d));
}

// shadcn-алиасы после последнего шага
if (step === "d" && fs.existsSync(path.join(root, "components.json"))) {
  const cj = JSON.parse(fs.readFileSync(path.join(root, "components.json"), "utf8"));
  cj.aliases = { ...cj.aliases, components: "@/shared", utils: "@/shared/lib/utils", ui: "@/shared/ui", lib: "@/shared/lib", hooks: "@/shared/hooks" };
  fs.writeFileSync(path.join(root, "components.json"), JSON.stringify(cj, null, 2) + "\n");
  console.log("components.json: алиасы shadcn обновлены.");
}

// ---------------------------------------------------------------- самопроверка
const after = [];
for (const d of SCAN_DIRS) walk(path.join(root, d), after);
for (const extra of ["public/data/products.ts", "public/data/features.ts"]) if (fs.existsSync(path.join(root, extra))) after.push(extra);
const afterSet = new Set(after);
const exists = (base) => [".ts", ".tsx", "/index.ts", "/index.tsx", "", ".json", ".css"].some((s) => fs.existsSync(path.join(root, base + s)) && (s !== "" || fs.statSync(path.join(root, base)).isFile()));
const broken = [];
for (const file of after) {
  const text = fs.readFileSync(path.join(root, file), "utf8");
  const specs = [...text.matchAll(importRe)].map((m) => m[4]).concat([...text.matchAll(sideEffectRe)].map((m) => m[3]), [...text.matchAll(dynamicRe)].map((m) => m[3]));
  for (const spec of specs) {
    if (!(spec.startsWith("@/") || spec.startsWith("."))) continue;
    const base = spec.startsWith("@/") ? spec.slice(2) : path.posix.normalize(path.posix.join(path.posix.dirname(file), spec));
    if (!exists(base.replace(/\/$/, ""))) broken.push(`${file}: ${spec}`);
  }
}
if (broken.length) {
  console.error("\nНе найдены файлы для импортов:\n  " + broken.join("\n  "));
  process.exit(1);
}
console.log("Самопроверка импортов: всё найдено. Теперь выполните: npm run build");
