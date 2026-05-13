/**
 * Build guard: evita que placeholders __PENDIENTE__ lleguen a producción.
 * Corre automáticamente antes de `next build`.
 *
 * Uso: node scripts/validate-config.mjs
 * Salida: 0 si todo ok, 1 si hay placeholders.
 */
import { readFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const config_path = resolve(__dirname, "..", "lib", "site_config.js");
const layout_path = resolve(__dirname, "..", "app", "layout.js");

const PENDIENTE_RE = /__PENDIENTE_R\d+__/g;

let exit_code = 0;

function check_file(file_path, label) {
  try {
    const content = readFileSync(file_path, "utf-8");
    const matches = content.match(PENDIENTE_RE);
    if (matches) {
      const unique = [...new Set(matches)];
      console.error(`❌ [${label}] Placeholders encontrados: ${unique.join(", ")}`);
      exit_code = 1;
    } else {
      console.log(`✅ [${label}] Sin placeholders.`);
    }
  } catch (err) {
    console.error(`⚠️  [${label}] No se pudo leer: ${err.message}`);
  }
}

check_file(config_path, "lib/site_config.js");
check_file(layout_path, "app/layout.js");

if (exit_code !== 0) {
  console.error("\n❌ ERROR: Hay placeholders __PENDIENTE__ sin reemplazar. Corregí antes de buildear.");
} else {
  console.log("\n✅ Todos los placeholders fueron reemplazados. Build OK.");
}

process.exit(exit_code);
