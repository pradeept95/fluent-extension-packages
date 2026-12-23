// ponytail: @nx/js 19.8 writes the entry .d.ts (index.cjs.d.ts) with path.relative(), so on Windows
// it emits `export * from "./src\\index"`, which breaks types on macOS/Linux. Delete this script
// (and the postinstall hook) after upgrading Nx to a version that normalizes the path.
const fs = require('fs');
const file = require.resolve('@nx/js/src/plugins/rollup/type-definitions.js');
const bad = "JSON.stringify('./' + entrySourceDtsName)";
const good = "JSON.stringify('./' + entrySourceDtsName.split(path_1.sep).join('/'))";
const src = fs.readFileSync(file, 'utf8');
if (src.includes(good)) process.exit(0);
if (!src.includes(bad)) {
  console.warn(`[patch-nx-dts] pattern not found in ${file}; check entry .d.ts paths after building.`);
  process.exit(0);
}
fs.writeFileSync(file, src.replace(bad, good));
console.log('[patch-nx-dts] patched', file);
