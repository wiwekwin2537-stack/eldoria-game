const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const read = rel => fs.readFileSync(path.join(root, rel), 'utf8');

const INGOTS = ['ingSt', 'ingot', 'ingCu', 'ingAg', 'ingAu', 'ingDm'];

/* 1. World boss auction LOOT must NOT include crafted sets (tier <= 10), finished ingots, or gear > +3 */
const worldSrc = read('world.js');
const lootMatch = worldSrc.match(/const LOOT = \[([\s\S]*?)\];/);
assert.ok(lootMatch, 'LOOT array not found in world.js');
const entries = [...lootMatch[1].matchAll(/\{\s*k:\s*'([^']+)',\s*id:\s*'([^']+)'(?:,\s*e:\s*(\d+))?/g)];
assert.ok(entries.length >= 10, 'expected >=10 world boss auction entries');

for (const [, k, id, enhStr] of entries) {
  assert.ok(!INGOTS.includes(id), `world boss LOOT must not include finished ingot ${id}`);
  if (k === 'gear') {
    const tierMatch = id.match(/(\d+)$/);
    assert.ok(tierMatch, `invalid gear id in world.js LOOT: ${id}`);
    const tier = Number(tierMatch[1]);
    assert.ok(tier >= 11, `world boss LOOT gear ${id} must be boss-exclusive (tier>=11), not crafted set`);
    const enh = Number(enhStr || 0);
    assert.ok(enh >= 0 && enh <= 3, `world boss LOOT gear ${id} enhance +${enh} exceeds GAME_DESIGN +3 cap`);
  }
}

/* 2. endless_common mob loot table must not list finished ingots */
const coreSrc = read('js/031-core.js');
const ecMatch = coreSrc.match(/endless_common:\{rolls:\[([^\]]+)\]\}/);
assert.ok(ecMatch, 'endless_common not found');
for (const ing of INGOTS) {
  assert.ok(!ecMatch[1].includes(`'${ing}'`), `endless_common must not drop finished ingot ${ing}`);
}

/* 3. NOMOB31 and NOORE40 block all finished ingots */
const fix31 = read('js/062-fix31.js');
const fix40 = read('js/072-fix40.js');
for (const ing of INGOTS) {
  assert.ok(fix31.includes(`'${ing}'`), `NOMOB31 missing ${ing}`);
  assert.ok(fix40.includes(`'${ing}'`), `NOORE40 missing ${ing}`);
}

console.log('economy_rules_test: PASS');
