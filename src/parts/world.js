/* Blokwereld v4 — survival-blokkenwereld (three.js). Eigen textures, skins, modellen en code; geen Minecraft-assets.
   Oneindige wereld met 13 biomes, grotten, ertsen, licht, mobs, vechten, mijnen met barsten en gruis, items op de grond,
   inventory, craften, oven, kist, landbouw, dag/nacht, slapen, naam + skin. Multiplayer via Firebase (window.BW_FIREBASE).
   Gebruik: const w = Blokwereld.mount(element); ... w.destroy(); */
window.Blokwereld = (() => {
  const THREE_URL = 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';
  const FB_URL = 'https://www.gstatic.com/firebasejs/10.12.2/';
  const CH = 16, H = 96, SEA = 34, VIEW = 5, DAY = 600, STORE = 'blokwereld-v4';

  /* =============== blokken en items =============== */
  const DEF = [
    ['air', 'Lucht', null, {}],
    ['grass', 'Grasblok', ['grass_top', 'grass_side', 'dirt'], { h: .6, tool: 'shovel', drop: 'dirt', tint: 'top' }],
    ['dirt', 'Aarde', 'dirt', { h: .5, tool: 'shovel' }],
    ['stone', 'Steen', 'stone', { h: 1.5, tool: 'pickaxe', need: 1, drop: 'cobble' }],
    ['cobble', 'Keien', 'cobble', { h: 2, tool: 'pickaxe', need: 1 }],
    ['sand', 'Zand', 'sand', { h: .5, tool: 'shovel', fall: 1 }],
    ['gravel', 'Grind', 'gravel', { h: .6, tool: 'shovel', fall: 1 }],
    ['log', 'Eikenstam', ['log_top', 'log_side', 'log_top'], { h: 2, tool: 'axe' }],
    ['leaves', 'Eikenbladeren', 'leaves', { h: .2, leaf: 1, drop: null, tool: 'axe', tint: 1 }],
    ['planks', 'Planken', 'planks', { h: 2, tool: 'axe' }],
    ['birch_log', 'Berkenstam', ['birch_top', 'birch_side', 'birch_top'], { h: 2, tool: 'axe' }],
    ['birch_leaves', 'Berkenbladeren', 'birch_leaves', { h: .2, leaf: 1, drop: null, tool: 'axe' }],
    ['snow_grass', 'Besneeuwd gras', ['snow', 'snow_side', 'dirt'], { h: .6, tool: 'shovel', drop: 'dirt' }],
    ['snow', 'Sneeuw', 'snow', { h: .2, tool: 'shovel' }],
    ['sandstone', 'Zandsteen', ['sandstone_top', 'sandstone_side', 'sandstone_top'], { h: .8, tool: 'pickaxe', need: 1 }],
    ['cactus', 'Cactus', ['cactus_top', 'cactus_side', 'cactus_top'], { h: .4, cactus: 1 }],
    ['coal_ore', 'Steenkoolerts', 'coal_ore', { h: 3, tool: 'pickaxe', need: 1, drop: 'coal' }],
    ['iron_ore', 'IJzererts', 'iron_ore', { h: 3, tool: 'pickaxe', need: 2 }],
    ['gold_ore', 'Gouderts', 'gold_ore', { h: 3, tool: 'pickaxe', need: 3 }],
    ['diamond_ore', 'Diamanterts', 'diamond_ore', { h: 3, tool: 'pickaxe', need: 3, drop: 'diamond' }],
    ['bedrock', 'Bodemgesteente', 'bedrock', { h: Infinity }],
    ['water', 'Water', 'water', { liquid: 1 }],
    ['table', 'Werkbank', ['table_top', 'table_side', 'planks'], { h: 2.5, tool: 'axe', use: 'table' }],
    ['furnace', 'Oven', ['furnace_top', 'furnace_front', 'furnace_top'], { h: 3.5, tool: 'pickaxe', need: 1, use: 'furnace' }],
    ['glass', 'Glas', 'glass', { h: .3, glass: 1, drop: null }],
    ['torch', 'Fakkel', 'torch', { h: 0, shape: 'torch', light: 14 }],
    ['bed', 'Bed', ['bed_top', 'bed_side', 'planks'], { h: .2, shape: 'slab', use: 'bed', tool: 'axe' }],
    ['smooth', 'Gladde steen', 'smooth', { h: 2, tool: 'pickaxe', need: 1 }],
    ['indigo', 'Indigo bakstenen', 'indigo', { h: 2, tool: 'pickaxe', need: 1 }],
    ['tall_grass', 'Gras', 'tall_grass', { h: 0, shape: 'cross', drop: null, tint: 1 }],
    ['poppy', 'Klaproos', 'poppy', { h: 0, shape: 'cross' }],
    ['dandelion', 'Paardenbloem', 'dandelion', { h: 0, shape: 'cross' }],
    ['wool', 'Wol', 'wool', { h: .8 }],
    ['chest', 'Kist', ['chest_top', 'chest_front', 'chest_top'], { h: 2.5, tool: 'axe', use: 'chest' }],
    ['farmland', 'Akker', ['farmland', 'dirt', 'dirt'], { h: .6, tool: 'shovel', drop: 'dirt', shape: 'farm' }],
    ['wheat0', 'Tarwe', 'wheat0', { h: 0, shape: 'cross', drop: 'seeds', crop: 0 }],
    ['wheat1', 'Tarwe', 'wheat1', { h: 0, shape: 'cross', drop: 'seeds', crop: 1 }],
    ['wheat2', 'Tarwe', 'wheat2', { h: 0, shape: 'cross', drop: 'seeds', crop: 2 }],
    ['wheat3', 'Tarwe', 'wheat3', { h: 0, shape: 'cross', drop: 'wheat', crop: 3 }],
    ['sapling', 'Boompje', 'sapling', { h: 0, shape: 'cross', plant: 1 }],
    ['spruce_log', 'Sparrenstam', ['spruce_top', 'spruce_side', 'spruce_top'], { h: 2, tool: 'axe' }],
    ['spruce_leaves', 'Sparrennaalden', 'spruce_leaves', { h: .2, leaf: 1, drop: null, tool: 'axe' }],
    ['acacia_log', 'Acaciastam', ['acacia_top', 'acacia_side', 'acacia_top'], { h: 2, tool: 'axe' }],
    ['acacia_leaves', 'Acaciabladeren', 'acacia_leaves', { h: .2, leaf: 1, drop: null, tool: 'axe', tint: 1 }],
    ['ice', 'IJs', 'ice', { h: .5, tool: 'pickaxe', drop: null }],
    ['sugar_cane', 'Suikerriet', 'sugar_cane', { h: 0, shape: 'cross', cane: 1 }],
    ['pumpkin', 'Pompoen', ['pumpkin_top', 'pumpkin_side', 'pumpkin_top'], { h: 1, tool: 'axe' }],
    ['mossy_cobble', 'Bemoste keien', 'mossy_cobble', { h: 2, tool: 'pickaxe', need: 1 }],
    ['dead_bush', 'Dode struik', 'dead_bush', { h: 0, shape: 'cross', drop: 'stick' }],
    ['clay', 'Klei', 'clay', { h: .6, tool: 'shovel' }],
    ['red_sand', 'Rood zand', 'red_sand', { h: .5, tool: 'shovel', fall: 1 }],
    ['terracotta', 'Terracotta', 'terracotta', { h: 1.25, tool: 'pickaxe', need: 1 }],
    ['bed_head', 'Bed', ['bed_pillow', 'bed_side', 'planks'], { h: .2, shape: 'slab', use: 'bed', tool: 'axe', drop: 'bed' }]
  ];
  const BID = {}, BLK = DEF.map(([k, n, t, p], i) => { BID[k] = i; return Object.assign({ k, n, t: t && (Array.isArray(t) ? t : [t, t, t]) }, p); });
  const ITEMS = { stick: 'Stok', coal: 'Steenkool', iron_ingot: 'IJzerstaaf', gold_ingot: 'Goudstaaf', diamond: 'Diamant', apple: 'Appel',
    seeds: 'Tarwezaden', wheat: 'Tarwe', bread: 'Brood', raw_pork: 'Rauw varkensvlees', cooked_pork: 'Gebakken varkensvlees', raw_beef: 'Rauw rundvlees', steak: 'Biefstuk',
    raw_chicken: 'Rauwe kip', cooked_chicken: 'Gebakken kip', rotten_flesh: 'Rot vlees', bone: 'Bot', gunpowder: 'Buskruit', leather: 'Leer', feather: 'Veer' };
  const FOOD = { apple: 4, bread: 5, raw_pork: 3, cooked_pork: 8, raw_beef: 3, steak: 8, raw_chicken: 2, cooked_chicken: 6, rotten_flesh: 3 };
  const MATS = { wood: ['Houten', 1, 2, 60, 4], stone: ['Stenen', 2, 4, 132, 5], iron: ['IJzeren', 3, 6, 250, 6], diamond: ['Diamanten', 4, 8, 1561, 7] };
  const TOOLN = { pickaxe: 'houweel', axe: 'bijl', shovel: 'schep', sword: 'zwaard', hoe: 'schoffel' };
  const TOOL = {};
  for (const m in MATS) for (const t in TOOLN) { const key = m + '_' + t; ITEMS[key] = MATS[m][0] + ' ' + TOOLN[t]; TOOL[key] = { type: t, tier: MATS[m][1], speed: MATS[m][2], dur: MATS[m][3], dmg: t === 'sword' ? MATS[m][4] : t === 'axe' ? MATS[m][4] - 1 : 2 }; }
  const ARMN = { helmet: ['helm', 0, 11], chestplate: ['harnas', 1, 16], leggings: ['beenstukken', 2, 15], boots: ['laarzen', 3, 13] };
  const AMAT = { leather: ['Leren', 'leather', [1, 3, 2, 1], 5], gold: ['Gouden', 'gold_ingot', [2, 5, 3, 1], 7], iron: ['IJzeren', 'iron_ingot', [2, 6, 5, 2], 15], diamond: ['Diamanten', 'diamond', [3, 8, 6, 3], 33] };
  const ARMOR = {};
  for (const m in AMAT) for (const p in ARMN) { const key = m + '_' + p; ITEMS[key] = AMAT[m][0] + ' ' + ARMN[p][0]; ARMOR[key] = { slot: ARMN[p][1], pts: AMAT[m][2][ARMN[p][1]], dur: ARMN[p][2] * AMAT[m][3], mat: m }; }
  const DUR = k => TOOL[k] ? TOOL[k].dur : ARMOR[k] ? ARMOR[k].dur : 0;
  const ACOL = { leather: '#8B5A33', gold: '#E8C33A', iron: '#C9CCD1', diamond: '#4FD9CF' };
  const isBlockItem = k => BID[k] !== undefined && !/^wheat\d$/.test(k) && k !== 'bed_head';
  const nameOf = k => BID[k] !== undefined ? BLK[BID[k]].n : (ITEMS[k] || k);
  const maxStack = k => TOOL[k] || ARMOR[k] ? 1 : 64;
  const opaque = id => id > 0 && !BLK[id].leaf && !BLK[id].glass && !BLK[id].liquid && !BLK[id].shape;
  const solid = id => id > 0 && !BLK[id].liquid && BLK[id].shape !== 'torch' && BLK[id].shape !== 'cross';
  const placeAs = k => k === 'seeds' ? 'wheat0' : k;

  /* =============== recepten =============== */
  const TAG = { '#log': ['log', 'birch_log', 'spruce_log', 'acacia_log'], '#leaves': ['leaves', 'birch_leaves', 'spruce_leaves', 'acacia_leaves'] };
  const RECIPES = [
    { s: ['L'], k: { L: '#log' }, out: ['planks', 4] },
    { s: ['P', 'P'], k: { P: 'planks' }, out: ['stick', 4] },
    { s: ['PP', 'PP'], k: { P: 'planks' }, out: ['table', 1] },
    { s: ['C', 'S'], k: { C: 'coal', S: 'stick' }, out: ['torch', 4] },
    { s: ['CCC', 'C C', 'CCC'], k: { C: 'cobble' }, out: ['furnace', 1] },
    { s: ['PPP', 'P P', 'PPP'], k: { P: 'planks' }, out: ['chest', 1] },
    { s: ['WWW', 'PPP'], k: { W: 'wool', P: 'planks' }, out: ['bed', 1] },
    { s: ['WWW'], k: { W: 'wheat' }, out: ['bread', 1] },
    { s: ['SS', 'SS'], k: { S: 'smooth' }, out: ['indigo', 4] },
    { s: ['SS', 'SS'], k: { S: 'sand' }, out: ['sandstone', 1] }
  ];
  for (const [mat, item] of [['wood', 'planks'], ['stone', 'cobble'], ['iron', 'iron_ingot'], ['diamond', 'diamond']]) {
    RECIPES.push({ s: ['MMM', ' S ', ' S '], k: { M: item, S: 'stick' }, out: [mat + '_pickaxe', 1] });
    RECIPES.push({ s: ['MM', 'MS', ' S'], k: { M: item, S: 'stick' }, out: [mat + '_axe', 1] });
    RECIPES.push({ s: ['M', 'S', 'S'], k: { M: item, S: 'stick' }, out: [mat + '_shovel', 1] });
    RECIPES.push({ s: ['M', 'M', 'S'], k: { M: item, S: 'stick' }, out: [mat + '_sword', 1] });
    RECIPES.push({ s: ['MM', ' S', ' S'], k: { M: item, S: 'stick' }, out: [mat + '_hoe', 1] });
  }
  for (const m in AMAT) { const M = { M: AMAT[m][1] };
    RECIPES.push({ s: ['MMM', 'M M'], k: M, out: [m + '_helmet', 1] }, { s: ['M M', 'MMM', 'MMM'], k: M, out: [m + '_chestplate', 1] },
      { s: ['MMM', 'M M', 'M M'], k: M, out: [m + '_leggings', 1] }, { s: ['M M', 'M M'], k: M, out: [m + '_boots', 1] }); }
  const SMELT = { iron_ore: 'iron_ingot', gold_ore: 'gold_ingot', sand: 'glass', red_sand: 'glass', cobble: 'smooth', log: 'coal', birch_log: 'coal', spruce_log: 'coal', acacia_log: 'coal', raw_pork: 'cooked_pork', raw_beef: 'steak', raw_chicken: 'cooked_chicken' };
  const FUEL = { coal: 8, planks: 1.5, log: 1.5, birch_log: 1.5, spruce_log: 1.5, acacia_log: 1.5, stick: .5, table: 1.5, chest: 1.5, sapling: .5 };
  const SMELT_T = 4;
  function craft(grid, n) {
    let minX = n, minY = n, maxX = -1, maxY = -1;
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (grid[y * n + x]) { minX = Math.min(minX, x); maxX = Math.max(maxX, x); minY = Math.min(minY, y); maxY = Math.max(maxY, y); }
    if (maxX < 0) return null;
    const w = maxX - minX + 1, h = maxY - minY + 1, cell = (x, y) => grid[(y + minY) * n + x + minX];
    for (const r of RECIPES) {
      const rw = Math.max(...r.s.map(s => s.length)), rh = r.s.length; if (rw !== w || rh !== h) continue;
      const fits = (c, item) => { if (c === ' ') return !item; if (!item) return false; const want = r.k[c]; return TAG[want] ? TAG[want].includes(item) : want === item; };
      for (const mirror of [false, true]) { let ok = true;
        for (let y = 0; y < h && ok; y++) for (let x = 0; x < w && ok; x++) if (!fits(r.s[y][mirror ? w - 1 - x : x] || ' ', cell(x, y))) ok = false;
        if (ok) return r.out; }
    }
    return null;
  }

  /* =============== ruis, biomes en terrein =============== */
  const SEED = 20261204;
  const h2 = (x, z, s = 0) => { let h = (x * 374761393 + z * 668265263 + (SEED + s * 7919) * 2147483647) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967295; };
  const h3 = (x, y, z, s = 0) => h2(x * 31 + y * 7919, z * 17 - y * 131, s);
  const sm = t => t * t * (3 - 2 * t);
  const n2 = (x, z, s) => { const xi = Math.floor(x), zi = Math.floor(z), xf = sm(x - xi), zf = sm(z - zi); const a = h2(xi, zi, s), b = h2(xi + 1, zi, s), c = h2(xi, zi + 1, s), d = h2(xi + 1, zi + 1, s); return a + (b - a) * xf + (c - a) * zf + (a - b - c + d) * xf * zf; };
  const fbm = (x, z, s, o = 4) => { let v = 0, a = .5, f = 1, t = 0; for (let i = 0; i < o; i++) { v += n2(x * f, z * f, s + i) * a; t += a; a *= .5; f *= 2; } return v / t; };
  const n3 = (x, y, z, s) => { const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z), xf = sm(x - xi), yf = sm(y - yi), zf = sm(z - zi); const l = (a, b, t) => a + (b - a) * t, c = (i, j, k) => h3(xi + i, yi + j, zi + k, s);
    return l(l(l(c(0, 0, 0), c(1, 0, 0), xf), l(c(0, 1, 0), c(1, 1, 0), xf), yf), l(l(c(0, 0, 1), c(1, 0, 1), xf), l(c(0, 1, 1), c(1, 1, 1), xf), yf), zf); };
  // grasskleur per biome (vermenigvuldigd met een grijze texture), zoals bij echte blokkenspellen
  const GRASS_T = { plains: [.60, .84, .38], forest: [.50, .80, .34], birch_forest: [.56, .82, .38], taiga: [.50, .72, .40], snowy_taiga: [.54, .72, .48], snowy: [.60, .76, .62],
    savanna: [.80, .76, .38], swamp: [.44, .50, .28], desert: [.80, .76, .38], badlands: [.74, .58, .36], mountain: [.52, .72, .50], ocean: [.60, .84, .38], frozen_ocean: [.60, .76, .62] };
  const WATER_T = { swamp: [.58, .68, .48], frozen_ocean: [.8, .88, 1], snowy: [.8, .88, 1], snowy_taiga: [.8, .88, 1] };
  const BIOME_NL = { plains: 'Vlakte', forest: 'Bos', birch_forest: 'Berkenbos', taiga: 'Taiga', snowy_taiga: 'Besneeuwde taiga', snowy: 'Sneeuwvlakte', savanna: 'Savanne', swamp: 'Moeras', desert: 'Woestijn', badlands: 'Badlands', mountain: 'Bergen', ocean: 'Oceaan', frozen_ocean: 'Bevroren oceaan' };
  const ONE = [1, 1, 1];
  // vertexkleuren werken lineair: sRGB-tint omzetten zodat het groen even verzadigd is als in de iconen
  const LIN = t => t.map(v => Math.pow(v, 2.2));
  const GRASS_L = Object.fromEntries(Object.entries(GRASS_T).map(([k, v]) => [k, LIN(v)])), WATER_L = Object.fromEntries(Object.entries(WATER_T).map(([k, v]) => [k, LIN(v)]));
  const LEAF_L = Object.fromEntries(Object.entries(GRASS_T).map(([k, v]) => [k, LIN(v.map((x, i) => x * [.86, .9, .86][i]))]));
  const colCache = new Map();
  function column(x, z) {
    const key = x * 100003 + z; let c = colCache.get(key); if (c) return c;
    const temp = fbm(x / 560, z / 560, 11, 3), moist = fbm(x / 470 + 90, z / 470 - 40, 23, 3), ridge = fbm(x / 260, z / 260, 37, 4), cont = fbm(x / 900, z / 900, 41, 3), odd = fbm(x / 650, z / 650, 59, 2);
    let hgt = SEA + (cont - .45) * 34 + (fbm(x / 120, z / 120, 5, 4) - .5) * 18 + (fbm(x / 30, z / 30, 7, 2) - .5) * 5;
    if (ridge > .58) hgt += (ridge - .58) * 160;
    let biome;
    if (hgt > SEA + 30) biome = 'mountain';
    else if (hgt < SEA - 3) biome = temp < .4 ? 'frozen_ocean' : 'ocean';
    else if (temp > .58) biome = moist < .45 ? (odd > .54 ? 'badlands' : 'desert') : moist < .53 ? 'savanna' : 'forest';
    else if (temp < .4) biome = moist > .5 ? 'snowy_taiga' : 'snowy';
    else if (temp < .46) biome = 'taiga';
    else if (moist > .58) biome = 'swamp';
    else if (moist > .52) biome = odd > .52 ? 'birch_forest' : 'forest';
    else biome = 'plains';
    if (biome === 'swamp') hgt = SEA - 1 + Math.round((hgt - SEA) * .3 + (n2(x / 7, z / 7, 71) - .5) * 3);
    if (biome === 'badlands' && fbm(x / 46, z / 46, 73, 2) > .56) hgt += 9;
    hgt = Math.max(4, Math.min(H - 8, Math.floor(hgt)));
    c = { h: hgt, biome }; if (colCache.size > 80000) colCache.clear(); colCache.set(key, c); return c;
  }
  const TREE_DENS = { forest: .034, birch_forest: .034, taiga: .03, snowy_taiga: .024, swamp: .018, plains: .004, savanna: .006, snowy: .003, desert: .006, badlands: .003, mountain: .004 };
  function treeAt(x, z) {
    const c = column(x, z); if (c.h <= SEA - (c.biome === 'swamp' ? 1 : -1)) return null;
    if (h2(x, z, 91) > (TREE_DENS[c.biome] || 0)) return null;
    const size = 4 + (h2(x, z, 94) * 3 | 0), b = c.biome;
    if (b === 'desert' || b === 'badlands') return { type: 'cactus', h: c.h, size: 1 + (h2(x, z, 92) * 3 | 0) };
    if (b === 'mountain' && c.h > SEA + 40) return null;
    const type = b === 'taiga' || b === 'snowy_taiga' || b === 'snowy' || b === 'mountain' ? 'spruce' : b === 'savanna' ? 'acacia' : b === 'birch_forest' ? 'birch' : b === 'forest' && h2(x, z, 93) < .3 ? 'birch' : 'oak';
    return { type, h: c.h, size: type === 'spruce' ? size + 2 : size };
  }
  function plantTree(put, x, baseY, z, type, size) {
    const box = (cx, cy, cz, r, id, cut) => { for (let dx = -r; dx <= r; dx++) for (let dz = -r; dz <= r; dz++) { if (cut && r > 0 && Math.abs(dx) === r && Math.abs(dz) === r) continue; put(cx + dx, cy, cz + dz, id, true); } };
    if (type === 'spruce') { const lf = BID.spruce_leaves, top = baseY + size;
      put(x, top + 1, z, lf, true); box(x, top, z, 1, lf, true);
      for (let i = 1, y = top - 1; y > baseY + 2; i++, y--) box(x, y, z, Math.min(3, (i % 2 ? 1 : 2) + (i >> 2)), lf, true);
      for (let y = 1; y <= size; y++) put(x, baseY + y, z, BID.spruce_log, false); return; }
    if (type === 'acacia') { const r = h2(x, z, 98), dx = r < .25 ? 1 : r < .5 ? -1 : 0, dz = r >= .5 ? (r < .75 ? 1 : -1) : 0; let cx = x, cz = z, y = baseY;
      for (let i = 1; i <= 3; i++) put(x, baseY + i, z, BID.acacia_log, false); y = baseY + 3;
      for (let j = 0; j < 2; j++) { cx += dx; cz += dz; y++; put(cx, y, cz, BID.acacia_log, false); }
      box(cx, y + 1, cz, 2, BID.acacia_leaves, true); box(cx, y + 2, cz, 1, BID.acacia_leaves, false); return; }
    const log = type === 'birch' ? BID.birch_log : BID.log, lf = type === 'birch' ? BID.birch_leaves : BID.leaves, top = baseY + size;
    for (let dy = -2; dy <= 1; dy++) { const r = dy >= 0 ? 1 : 2;
      for (let dx = -r; dx <= r; dx++) for (let dz = -r; dz <= r; dz++) { if (Math.abs(dx) === r && Math.abs(dz) === r && (dy >= 0 || h2(x + dx, z + dz, 70 + dy) < .5)) continue; put(x + dx, top + dy, z + dz, lf, true); } }
    for (let y = 1; y <= size; y++) put(x, baseY + y, z, log, false);
  }
  const FROZEN = { snowy: 1, snowy_taiga: 1, frozen_ocean: 1 };
  function generate(cx, cz) {
    const d = new Uint8Array(CH * CH * H), I = (x, y, z) => x + CH * (z + CH * y), X0 = cx * CH, Z0 = cz * CH;
    for (let lx = 0; lx < CH; lx++) for (let lz = 0; lz < CH; lz++) {
      const x = X0 + lx, z = Z0 + lz, { h, biome } = column(x, z), wet = h <= SEA + 1, deep = h < SEA - 2;
      for (let y = 0; y <= h; y++) {
        let id;
        if (y === 0 || (y === 1 && h2(x, z, 3) < .5)) id = BID.bedrock;
        else if (y === h) {
          if (biome === 'swamp') id = h < SEA ? (h2(x, z, 4) < .35 ? BID.clay : BID.dirt) : BID.grass;
          else if (biome === 'badlands') id = BID.red_sand;
          else if (wet) id = deep ? (h2(x, z, 4) < .12 ? BID.clay : h2(x, z, 5) < .45 ? BID.gravel : BID.sand) : BID.sand;
          else if (biome === 'desert') id = BID.sand;
          else if (biome === 'snowy' || biome === 'snowy_taiga' || (biome === 'mountain' && h > SEA + 44)) id = BID.snow_grass;
          else if (biome === 'mountain' && h > SEA + 34) id = BID.stone;
          else id = BID.grass;
        }
        else if (biome === 'badlands' && y > h - 14) id = y > h - 2 ? BID.red_sand : BID.terracotta;
        else if (y > h - 4) id = biome === 'desert' || (wet && biome !== 'swamp') ? (y > h - 3 ? BID.sand : BID.sandstone) : biome === 'mountain' && h > SEA + 34 ? BID.stone : BID.dirt;
        else { id = BID.stone; const r = h3(x, y, z, 5);
          if (y < 16 && h3(x, y, z, 7) < .0022) id = BID.diamond_ore;
          else if (y < 30 && h3(x, y, z, 6) < .0028) id = BID.gold_ore;
          else if (y < 56 && r > .991) id = BID.iron_ore;
          else if (y < 80 && r < .012) id = BID.coal_ore;
          else if (h3(x, y, z, 8) < .004) id = BID.gravel; }
        if (y > 2 && y < h - 2 && id !== BID.bedrock) { const a = n3(x / 26, y / 18, z / 26, 51), b = n3(x / 26, y / 18, z / 26, 52);
          if (Math.abs(a - .5) < .045 && Math.abs(b - .5) < .07) id = 0; else if (y < 30 && n3(x / 40, y / 24, z / 40, 53) > .78) id = 0;
          if (id === 0 && y < 20 && h3(x, y, z, 9) < .03) id = BID.mossy_cobble; }
        d[I(lx, y, lz)] = id;
      }
      for (let y = h + 1; y <= SEA; y++) d[I(lx, y, lz)] = FROZEN[biome] && y === SEA ? BID.ice : BID.water;
      // planten
      const topId = d[I(lx, h, lz)], up = h + 1, r = h2(x, z, 95);
      if (h > SEA && h < H - 4) {
        if (topId === BID.grass) {
          const tg = { plains: .16, forest: .08, birch_forest: .08, taiga: .07, savanna: .32, swamp: .05, mountain: .03 }[biome] || 0;
          if (r < tg) d[I(lx, up, lz)] = BID.tall_grass;
          else if ((biome === 'plains' || biome === 'forest' || biome === 'birch_forest') && r < tg + .02) d[I(lx, up, lz)] = h2(x, z, 96) < .5 ? BID.poppy : BID.dandelion;
          else if (biome === 'plains' && r > .9985) d[I(lx, up, lz)] = BID.pumpkin;
        } else if ((topId === BID.sand || topId === BID.red_sand) && (biome === 'desert' || biome === 'badlands') && r < .012) d[I(lx, up, lz)] = BID.dead_bush;
      }
      if (h === SEA && (topId === BID.sand || topId === BID.grass) && h2(x, z, 97) < .14 && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => column(x + a, z + b).h < SEA)) {
        const n = 1 + (h2(x, z, 99) * 3 | 0); for (let i = 1; i <= n; i++) d[I(lx, h + i, lz)] = BID.sugar_cane; }
    }
    for (let x = X0 - 3; x < X0 + CH + 3; x++) for (let z = Z0 - 3; z < Z0 + CH + 3; z++) {
      const t = treeAt(x, z); if (!t) continue;
      const put = (px, py, pz, id, soft) => { const lx = px - X0, lz = pz - Z0; if (lx < 0 || lz < 0 || lx >= CH || lz >= CH || py < 0 || py >= H) return; const i = I(lx, py, lz); if (soft && d[i] && !BLK[d[i]].shape && !BLK[d[i]].liquid) return; d[i] = id; };
      if (t.type === 'cactus') { for (let y = 1; y <= t.size; y++) put(x, t.h + y, z, BID.cactus); continue; }
      plantTree(put, x, t.h, z, t.type, t.size);
    }
    return d;
  }

  /* =============== textures (16×16 pixelart, procedureel getekend) =============== */
  const TILE_NAMES = ['grass_top', 'grass_side', 'dirt', 'stone', 'cobble', 'sand', 'gravel', 'log_top', 'log_side', 'leaves', 'planks', 'birch_top', 'birch_side', 'birch_leaves',
    'snow', 'snow_side', 'sandstone_top', 'sandstone_side', 'cactus_top', 'cactus_side', 'coal_ore', 'iron_ore', 'gold_ore', 'diamond_ore', 'bedrock', 'water',
    'table_top', 'table_side', 'furnace_top', 'furnace_front', 'glass', 'torch', 'bed_top', 'bed_side', 'bed_pillow', 'smooth', 'indigo',
    'tall_grass', 'poppy', 'dandelion', 'wool', 'chest_top', 'chest_front', 'farmland', 'wheat0', 'wheat1', 'wheat2', 'wheat3', 'sapling',
    'spruce_top', 'spruce_side', 'spruce_leaves', 'acacia_top', 'acacia_side', 'acacia_leaves', 'ice', 'sugar_cane', 'pumpkin_top', 'pumpkin_side', 'mossy_cobble', 'dead_bush', 'clay', 'red_sand', 'terracotta',
    'grass_top_c', 'leaves_c', 'acacia_leaves_c', 'tall_grass_c',
    'stick', 'coal', 'iron_ingot', 'gold_ingot', 'diamond', 'apple', 'seeds', 'wheat', 'bread', 'raw_pork', 'cooked_pork', 'raw_beef', 'steak', 'raw_chicken', 'cooked_chicken',
    'rotten_flesh', 'bone', 'gunpowder', 'leather', 'feather', 'arrow'];
  for (let k = 0; k < 10; k++) TILE_NAMES.push('crack' + k);
  for (const m in MATS) for (const t in TOOLN) TILE_NAMES.push(m + '_' + t);
  for (const m in AMAT) for (const p in ARMN) TILE_NAMES.push(m + '_' + p);
  const TI = Object.fromEntries(TILE_NAMES.map((n, i) => [n, i]));
  const COLS = 16, ROWS = Math.ceil(TILE_NAMES.length / COLS);
  const TINTED = { grass_top: 1, leaves: 1, acacia_leaves: 1, tall_grass: 1 };
  const tileFor = (name, colored) => colored && TINTED[name] ? name + '_c' : name;
  let ATLAS = null;
  function atlas() {
    if (ATLAS) return ATLAS;
    const cv = document.createElement('canvas'); cv.width = COLS * 16; cv.height = ROWS * 16;
    const g = cv.getContext('2d');
    let seed = 99; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const hex = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
    let T = 0, img = null;
    const begin = name => { T = TI[name]; img = g.createImageData(16, 16); };
    const end = () => g.putImageData(img, (T % COLS) * 16, Math.floor(T / COLS) * 16);
    const px = (x, y, c, a = 255) => { x |= 0; y |= 0; if (x < 0 || y < 0 || x > 15 || y > 15) return; const i = (y * 16 + x) * 4, [r, gg, b] = Array.isArray(c) ? c : hex(c); img.data[i] = r; img.data[i + 1] = gg; img.data[i + 2] = b; img.data[i + 3] = a; };
    const getp = (x, y) => { const i = (y * 16 + x) * 4; return [img.data[i], img.data[i + 1], img.data[i + 2], img.data[i + 3]]; };
    const mul = (c, f) => (Array.isArray(c) ? c : hex(c)).map(v => Math.max(0, Math.min(255, Math.round(v * f))));
    const pal = (p, w) => { let r = rnd() * w.reduce((a, b) => a + b, 0); for (let i = 0; i < p.length; i++) { r -= w[i]; if (r <= 0) return p[i]; } return p[p.length - 1]; };
    const fill = (p, w) => { for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) px(x, y, pal(p, w)); };
    const blotch = (p, w, n = 26) => { fill(p, w); for (let i = 0; i < n; i++) { const x = rnd() * 16 | 0, y = rnd() * 16 | 0, c = pal(p, w); px(x, y, c); if (rnd() < .6) px(x + 1, y, c); if (rnd() < .4) px(x, y + 1, c); } };
    const cells = (n, base, spread, edge) => { const pts = Array.from({ length: n }, () => [rnd() * 16, rnd() * 16, .78 + rnd() * spread]);
      for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { let a = 99, b = 99, ai = 0;
        for (let i = 0; i < n; i++) for (const ox of [-16, 0, 16]) for (const oy of [-16, 0, 16]) { const d = Math.hypot(x + .5 - pts[i][0] - ox, y + .5 - pts[i][1] - oy); if (d < a) { b = a; a = d; ai = i; } else if (d < b) b = d; }
        const hl = (b - a) < edge ? .5 : (b - a) < edge * 1.8 ? .76 : pts[ai][2] * (.94 + rnd() * .1) * (a < 1.4 ? 1.1 : 1); px(x, y, mul(base, hl)); } };
    const copy = from => { const t = TI[from]; const d = g.getImageData((t % COLS) * 16, Math.floor(t / COLS) * 16, 16, 16).data; for (let i = 0; i < d.length; i++) img.data[i] = d[i]; };
    const clear = () => { for (let i = 0; i < img.data.length; i++) img.data[i] = 0; };
    const line = (x0, y0, x1, y1, c, c2) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) || 1; for (let i = 0; i <= n; i++) { const x = Math.round(x0 + (x1 - x0) * i / n), y = Math.round(y0 + (y1 - y0) * i / n); px(x, y, c); if (c2) px(x + 1, y, c2); } };
    const outline = c => { const a = new Uint8ClampedArray(img.data); for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const i = (y * 16 + x) * 4; if (a[i + 3]) continue; let n = false; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const xx = x + dx, yy = y + dy; if (xx >= 0 && yy >= 0 && xx < 16 && yy < 16 && a[(yy * 16 + xx) * 4 + 3] > 0) n = true; } if (n) px(x, y, c); } };
    const rings = (bark, a, b) => { for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const r = Math.max(Math.abs(x - 7.5), Math.abs(y - 7.5)); px(x, y, r > 6.6 ? pal(bark, [2, 1]) : mul(Math.floor(r + (h2(x, y, 3) < .15 ? 1 : 0)) % 2 ? a : b, .94 + rnd() * .1)); } };
    const bark = (p, groove) => { for (let x = 0; x < 16; x++) { const gx = h2(x, 0, 21) < .3; for (let y = 0; y < 16; y++) { const g2 = gx && h2(x, y, 22) < .85; px(x, y, mul(g2 ? groove : pal(p, [3, 3, 2, 1].slice(0, p.length)), .93 + rnd() * .12)); } } };
    const ore = (name, base, light, dark) => { begin(name); copy('stone'); const spots = [[3, 3], [10, 2], [6, 8], [12, 9], [2, 12], [9, 13]];
      for (const [sx, sy] of spots) { if (rnd() < .15) continue; const shape = rnd() < .5 ? [[0, 0], [1, 0], [0, 1], [1, 1]] : [[0, 0], [1, 0], [2, 0], [1, 1], [0, 1]];
        for (const [dx, dy] of shape) px(sx + dx, sy + dy, base); px(sx, sy, light); const [lx, ly] = shape[shape.length - 1]; px(sx + lx + (rnd() < .5 ? 1 : 0), sy + ly, dark); } end(); };
    const tintCopy = (from, to, t) => { begin(to); copy(from); for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const [r, gg, b, a] = getp(x, y); if (a) px(x, y, [r * t[0], gg * t[1], b * t[2]], a); } end(); };

    const GRAY = ['#C6C6C6', '#B5B5B5', '#D4D4D4', '#A6A6A6', '#DEDEDE', '#979797'], GRW = [4, 4, 3, 2, 1, 1];
    const GR = ['#6FA246', '#7AAE4F', '#649A3E', '#86B95A', '#5A8F37'], GRSW = [4, 3, 3, 1, 1];
    const DI = ['#79553A', '#86603F', '#946B47', '#6A4A32', '#5D412C', '#A27A55'], DIW = [4, 4, 2, 2, 1, 1];
    const ST = ['#7D7D7D', '#868686', '#8F8F8F', '#737373', '#999999', '#6B6B6B'], STW = [4, 4, 3, 2, 1, 1];
    begin('grass_top'); blotch(GRAY, GRW, 44); for (let i = 0; i < 10; i++) { const x = rnd() * 16 | 0, y = rnd() * 16 | 0; px(x, y, '#E8E8E8'); } end();
    begin('dirt'); blotch(DI, DIW, 30); for (let i = 0; i < 7; i++) { const x = rnd() * 15 | 0, y = rnd() * 15 | 0; px(x, y, '#A9A096'); px(x + 1, y, '#857D73'); } end();
    begin('grass_side'); copy('dirt'); for (let x = 0; x < 16; x++) { const d = 3 + (h2(x, 1, 9) < .45 ? 1 : 0) + (h2(x, 2, 9) < .2 ? 2 : 0); for (let y = 0; y < d; y++) px(x, y, pal(GR, GRSW)); px(x, d, mul(pal(GR, GRSW), .72)); } end();
    begin('stone'); blotch(ST, STW, 36); for (let i = 0; i < 7; i++) { let x = rnd() * 16 | 0, y = rnd() * 16 | 0; const l = 2 + (rnd() * 3 | 0); for (let k = 0; k < l; k++) { px(x, y, '#626262'); px(x, y - 1, '#8E8E8E'); x++; if (rnd() < .4) y += rnd() < .5 ? 1 : -1; } } end();
    begin('cobble'); cells(9, '#878787', .3, .85); end();
    begin('mossy_cobble'); copy('cobble'); for (let i = 0; i < 6; i++) { const cx = rnd() * 16, cy = rnd() * 16, r = 1.5 + rnd() * 2.5; for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) if (Math.hypot(x - cx, y - cy) < r && rnd() < .85) px(x, y, pal(['#5C7A3A', '#6B8E43', '#4E6A30'], [3, 2, 2])); } end();
    begin('sand'); blotch(['#DBCF98', '#E2D7A3', '#D2C48B', '#E8DEAF', '#CBBC80'], [4, 4, 2, 2, 1], 30); end();
    begin('red_sand'); blotch(['#BE6621', '#B35E1C', '#C8712A', '#A95717', '#D07D36'], [4, 3, 3, 2, 1], 30); end();
    begin('terracotta'); blotch(['#985E43', '#8F5840', '#A06549', '#935A42'], [4, 3, 2, 2], 14); end();
    begin('clay'); blotch(['#A2A7B5', '#9A9FAD', '#ABB0BE', '#959AA8'], [4, 3, 2, 2], 18); end();
    begin('gravel'); cells(16, '#8A8380', .5, .65); end();
    begin('log_side'); bark(['#6B4D30', '#765536', '#5F4329', '#80603D'], '#43301D'); end();
    begin('log_top'); rings(['#6B4D30', '#5A3F26'], '#AE8152', '#C69B69'); end();
    begin('spruce_side'); bark(['#3E2B19', '#47321E', '#352415'], '#24180D'); end();
    begin('spruce_top'); rings(['#3E2B19', '#2E1F12'], '#6E5232', '#82623D'); end();
    begin('birch_side'); for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) px(x, y, mul('#E4E0D4', .92 + rnd() * .1)); for (let i = 0; i < 9; i++) { const y = rnd() * 16 | 0, x = rnd() * 12 | 0, l = 2 + (rnd() * 4 | 0); for (let k = 0; k < l; k++) px(x + k, y, '#34312C'); if (rnd() < .5) px(x, y + 1, '#55514A'); } end();
    begin('birch_top'); rings(['#DCD8CC', '#CFCBBE'], '#CDB883', '#DCC894'); end();
    begin('acacia_side'); bark(['#676157', '#5A554C', '#746E63'], '#47433C'); end();
    begin('acacia_top'); rings(['#676157', '#5A554C'], '#A84F2B', '#BA5B33'); end();
    const leafy = (name, p, holes = .14) => { begin(name); for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { if (rnd() < holes) { px(x, y, '#000000', 0); continue; } px(x, y, pal(p, [3, 3, 2, 2, 1])); } for (let i = 0; i < 16; i++) { const x = rnd() * 16 | 0, y = rnd() * 16 | 0; if (getp(x, y)[3]) px(x, y, mul(p[3], .8)); } end(); };
    leafy('leaves', ['#A8A8A8', '#989898', '#B8B8B8', '#858585', '#C8C8C8']);
    leafy('acacia_leaves', ['#A8A8A8', '#989898', '#B8B8B8', '#858585', '#C8C8C8'], .2);
    leafy('birch_leaves', ['#6A9A43', '#78A94F', '#83B45A', '#5C8A39', '#90BF66']);
    leafy('spruce_leaves', ['#2F4A2F', '#3A593A', '#43624A', '#284028', '#4C6E50'], .1);
    begin('planks'); for (let y = 0; y < 16; y++) { const b = y >> 2, seam = y % 4 === 3; for (let x = 0; x < 16; x++) { const cut = x === ((b * 5 + 4) & 15); const grain = (x * 3 + y * 7 + b * 11) % 9 === 0; px(x, y, seam || cut ? '#6F4C2C' : mul(grain ? '#A87C4C' : b % 2 ? '#B6895A' : '#C29466', .95 + rnd() * .07)); } } end();
    begin('snow'); blotch(['#F2F6FA', '#E8EEF5', '#FFFFFF', '#DCE5EE'], [4, 3, 3, 1], 20); end();
    begin('snow_side'); copy('dirt'); for (let x = 0; x < 16; x++) { const d = 3 + (h2(x, 4, 9) < .4 ? 1 : 0) + (h2(x, 5, 9) < .15 ? 2 : 0); for (let y = 0; y < d; y++) px(x, y, pal(['#F2F6FA', '#E8EEF5', '#FFFFFF'], [3, 2, 2])); } end();
    begin('ice'); for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) px(x, y, mul('#8EB4F2', .95 + rnd() * .06)); for (let i = 0; i < 5; i++) { const x0 = rnd() * 16 | 0, y0 = rnd() * 16 | 0; for (let k = 0; k < 4; k++) px(x0 + k, y0 - k, k % 2 ? '#C8DCFF' : '#B2CCFA'); } end();
    begin('sandstone_top'); blotch(['#D8C88E', '#DFD09A', '#D1BF83'], [3, 3, 2], 20); end();
    begin('sandstone_side'); for (let y = 0; y < 16; y++) { const band = y < 3 ? '#E2D3A0' : y === 3 || y === 11 ? '#BFAA6E' : y < 11 ? '#D6C58B' : '#CDBA7E'; for (let x = 0; x < 16; x++) px(x, y, mul(band, .95 + rnd() * .08)); } end();
    begin('cactus_side'); for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const stripe = x === 0 || x === 15 ? .6 : x % 4 === 2 ? .8 : 1; px(x, y, mul('#4C9A38', stripe * (.92 + rnd() * .12))); } for (let i = 0; i < 12; i++) { const x = 1 + (rnd() * 14 | 0), y = rnd() * 16 | 0; px(x, y, '#1E3D16'); px(x, y - 1, '#E6E0B4'); } end();
    begin('cactus_top'); rings(['#3E7F2D', '#356E27'], '#5AA845', '#68B652'); end();
    ore('coal_ore', '#2A2A2C', '#4D4D52', '#131314'); ore('iron_ore', '#D8AF93', '#F2D7C2', '#9E7862'); ore('gold_ore', '#F5D23F', '#FFF3A1', '#C9A12A'); ore('diamond_ore', '#4AE0D6', '#D0FFFB', '#1E9C93');
    begin('bedrock'); fill(['#3A3A3A', '#565656', '#262626', '#707070', '#161616'], [3, 3, 2, 1, 1]); end();
    begin('water'); for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const w = Math.sin((x * .9 + y * .45)) > .8; px(x, y, w ? '#7AAEF5' : pal(['#3F72D8', '#4A7EE2', '#3768CB'], [3, 2, 2]), 200); } end();
    begin('table_top'); copy('planks'); for (let i = 1; i < 15; i++) { px(i, 1, '#6E4C2C'); px(i, 14, '#6E4C2C'); px(1, i, '#6E4C2C'); px(14, i, '#6E4C2C'); } for (let i = 4; i < 12; i++) { px(i, 7, '#8B6A45'); px(7, i, '#8B6A45'); } end();
    begin('table_side'); copy('planks'); for (let y = 0; y < 3; y++) for (let x = 0; x < 16; x++) px(x, y, mul('#9C7346', .9 + rnd() * .1)); for (let i = 0; i < 7; i++) { px(3, 5 + i, '#5C5C60'); px(11, 6 + i, '#6E4C2C'); } for (const [x, y] of [[2, 5], [3, 4], [4, 5], [10, 6], [12, 6], [11, 5]]) px(x, y, '#9A9CA1'); end();
    begin('furnace_top'); cells(6, '#8F9196', .2, .6); end();
    begin('furnace_front'); cells(9, '#8A8C91', .3, .9); for (let y = 8; y < 14; y++) for (let x = 4; x < 12; x++) px(x, y, y === 8 || x === 4 || x === 11 ? '#3C3D40' : '#1A1A1C'); for (let x = 5; x < 11; x++) px(x, 13, rnd() < .5 ? '#E8742A' : '#F7B23E'); for (let x = 3; x < 13; x++) px(x, 4, '#5E6064'); end();
    begin('glass'); clear(); for (let i = 0; i < 16; i++) { px(i, 0, '#D8EEF5'); px(i, 15, '#D8EEF5'); px(0, i, '#D8EEF5'); px(15, i, '#D8EEF5'); } for (const [x, y] of [[3, 4], [4, 3], [5, 2], [10, 9], [11, 8], [12, 7], [11, 11]]) px(x, y, '#FFFFFF', 230); end();
    begin('torch'); clear(); for (let y = 6; y < 16; y++) { px(7, y, '#7A5532'); px(8, y, '#5E4024'); } px(7, 5, '#FFD34D'); px(8, 5, '#FFB13B'); px(7, 6, '#FFF3A8'); px(8, 6, '#FF9A2E'); px(7, 4, '#FFE27A'); px(8, 4, '#FF8A1E'); end();
    begin('bed_top'); for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) px(x, y, mul(x === 0 || x === 15 ? '#8E2525' : (x + y * 3) % 7 === 0 ? '#9E2B2B' : '#B83636', .95 + rnd() * .06)); end();
    begin('bed_pillow'); for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const pil = y > 2 && y < 11 && x > 1 && x < 14; px(x, y, pil ? mul('#F4F4F2', (y === 10 || x === 13 ? .86 : 1) * (.96 + rnd() * .04)) : mul(x === 0 || x === 15 ? '#8E2525' : '#B83636', .95 + rnd() * .06)); } end();
    begin('bed_side'); for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) px(x, y, y < 6 ? mul('#B83636', .95 + rnd() * .06) : y < 9 ? '#F2F2F0' : mul('#8B6440', .92 + rnd() * .1)); end();
    begin('smooth'); for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const e = x === 0 || y === 0 || x === 15 || y === 15; px(x, y, e ? '#8E9095' : mul('#A9ABB0', .97 + rnd() * .05)); } end();
    begin('indigo'); for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const row = y >> 2, off = row % 2 ? 4 : 0, mortar = y % 4 === 3 || ((x + off) % 8 === 7); px(x, y, mortar ? '#262A45' : mul('#4A5287', .88 + rnd() * .16)); } end();
    begin('tall_grass'); clear(); for (let i = 0; i < 9; i++) { const x = 1 + i * 1.6 + rnd(), h = 6 + rnd() * 9 | 0, lean = (rnd() - .5) * 3; for (let y = 0; y < h; y++) px(x + lean * y / h, 15 - y, pal(GRAY, GRW)); } end();
    const flower = (name, petal, petal2, center) => { begin(name); clear(); for (let y = 8; y < 16; y++) px(7, y, '#4C8635'); px(6, 12, '#5B9A3E'); px(5, 11, '#5B9A3E'); px(8, 13, '#5B9A3E'); px(9, 12, '#5B9A3E');
      for (const [x, y] of [[6, 4], [7, 3], [8, 4], [7, 5], [6, 5], [8, 5], [6, 6], [7, 7], [8, 6], [5, 5], [9, 5], [7, 4]]) px(x, y, (x + y) % 3 ? petal : petal2); px(7, 5, center); end(); };
    flower('poppy', '#D42A2A', '#E84848', '#2A1A12'); flower('dandelion', '#F5D23F', '#FFE97A', '#E0A92A');
    begin('sugar_cane'); clear(); for (const sx of [3, 8, 12]) for (let y = 0; y < 16; y++) { const seg = (y + sx) % 5 === 0; px(sx, y, seg ? '#A6DB7E' : '#82C65A'); px(sx + 1, y, seg ? '#8CCB64' : '#6AA84A'); if (y % 5 === 2 && rnd() < .6) px(sx + 2, y - 1, '#7DBE55'); } end();
    begin('dead_bush'); clear(); line(7, 15, 7, 9, '#7A5A32'); line(7, 10, 3, 5, '#8C6A3C'); line(7, 11, 12, 6, '#8C6A3C'); line(5, 8, 4, 3, '#946C3E'); line(10, 8, 12, 3, '#946C3E'); line(7, 9, 8, 3, '#7A5A32'); end();
    begin('pumpkin_side'); for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const rib = x % 4 === 0, edge = y === 0 || y === 15; px(x, y, mul(rib ? '#B65F10' : '#E08E1C', (edge ? .82 : 1) * (.95 + rnd() * .07))); } end();
    begin('pumpkin_top'); for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const a = Math.atan2(y - 7.5, x - 7.5), rib = Math.abs(Math.sin(a * 4)) < .25; px(x, y, mul(rib ? '#B65F10' : '#D9861A', .95 + rnd() * .07)); } for (let y = 6; y < 10; y++) for (let x = 6; x < 10; x++) px(x, y, (x + y) % 2 ? '#5E7A2A' : '#4C6522'); end();
    begin('wool'); for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) px(x, y, mul('#ECECEC', ((x + (y >> 1)) % 4 === 0 ? .88 : .96) + rnd() * .05)); end();
    begin('chest_top'); copy('planks'); for (let i = 0; i < 16; i++) { px(i, 0, '#4A3420'); px(i, 15, '#4A3420'); px(0, i, '#4A3420'); px(15, i, '#4A3420'); } end();
    begin('chest_front'); copy('planks'); for (let i = 0; i < 16; i++) { px(i, 0, '#4A3420'); px(i, 15, '#4A3420'); px(0, i, '#4A3420'); px(15, i, '#4A3420'); px(i, 6, '#4A3420'); } for (let y = 5; y < 9; y++) for (let x = 7; x < 9; x++) px(x, y, y === 5 || y === 8 ? '#6D6E73' : '#C9CBD0'); end();
    begin('farmland'); for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) px(x, y, y % 4 === 0 ? '#4E3522' : mul(pal(['#6A4A32', '#5D412C', '#73513A'], [3, 2, 2]), .95)); end();
    for (let s = 0; s < 4; s++) { begin('wheat' + s); clear(); const hgt = 4 + s * 3.5, col = s < 3 ? ['#5FA144', '#6BB04D', '#79BE58'][s] : '#D8B54A'; for (let i = 0; i < 6; i++) { const x = 2 + i * 2.4; for (let y = 0; y < hgt; y++) px(x, 15 - y, y > hgt - 3 && s === 3 ? '#C59A33' : col); if (s >= 2) px(x + 1, 15 - hgt + 1, s === 3 ? '#E8CB6A' : '#8CC66A'); } end(); }
    begin('sapling'); clear(); for (let y = 9; y < 16; y++) px(7, y, '#6B4D30'); for (const [x, y] of [[7, 3], [6, 4], [8, 4], [5, 5], [7, 5], [9, 5], [6, 6], [8, 6], [7, 7], [4, 6], [10, 6], [5, 7], [9, 7], [6, 8], [8, 8], [7, 4], [7, 6]]) px(x, y, rnd() < .5 ? '#3B7A2E' : '#529645'); end();
    // getinte kopieën voor iconen en vastgehouden items
    tintCopy('grass_top', 'grass_top_c', GRASS_T.plains); tintCopy('tall_grass', 'tall_grass_c', GRASS_T.plains);
    tintCopy('leaves', 'leaves_c', GRASS_T.forest.map((v, i) => v * [.86, .9, .86][i])); tintCopy('acacia_leaves', 'acacia_leaves_c', GRASS_T.savanna.map((v, i) => v * [.86, .9, .86][i]));
    // items
    begin('stick'); clear(); line(3, 13, 12, 4, '#7A5532', '#5E4024'); end();
    begin('coal'); clear(); for (let y = 4; y < 13; y++) for (let x = 4; x < 13; x++) if (Math.hypot(x - 8, y - 8.5) < 4.4 + rnd() * .6) px(x, y, pal(['#2A2A2C', '#3A3A3D', '#1C1C1E', '#4D4D52'], [3, 2, 2, 1])); end();
    const ingot = (n, a, b, c) => { begin(n); clear(); for (let y = 6; y < 12; y++) for (let x = 2 + (11 - y) * .5; x < 14 - (11 - y) * .5; x++) px(x, y, y === 6 ? b : y === 11 ? c : a); outline('#3A3A3A'); end(); };
    ingot('iron_ingot', '#D5D6D8', '#FFFFFF', '#8E9095'); ingot('gold_ingot', '#F2CF3D', '#FFF29A', '#B88A1E');
    begin('diamond'); clear(); for (let y = 3; y < 14; y++) for (let x = 2; x < 14; x++) if ((y < 7 && Math.abs(x - 7.5) < 6 - (7 - y) * .6) || (y >= 7 && Math.abs(x - 7.5) < 6 - (y - 7) * .9)) px(x, y, y < 6 ? '#B8FFFA' : x < 8 ? '#4FE3D6' : '#2BB8AE'); outline('#0E4F4A'); end();
    begin('apple'); clear(); for (let y = 4; y < 15; y++) for (let x = 2; x < 14; x++) if (Math.hypot(x - 7.5, y - 9.5) < 5.2) px(x, y, x < 6 && y < 9 ? '#F36A6A' : pal(['#D42A2A', '#C02020', '#E03A3A'], [3, 2, 2])); px(8, 3, '#5E4024'); px(8, 2, '#5E4024'); px(9, 2, '#4E9A3A'); px(10, 1, '#4E9A3A'); end();
    begin('seeds'); clear(); for (const [x, y] of [[5, 9], [8, 7], [10, 10], [6, 12], [11, 6], [4, 6], [9, 12]]) { px(x, y, '#4E9A3A'); px(x + 1, y, '#3C7A2C'); } end();
    begin('wheat'); clear(); for (let i = 0; i < 3; i++) { line(4 + i * 3, 14, 6 + i * 3, 3, '#C59A33'); for (let y = 3; y < 8; y++) px(5 + i * 3 + (y % 2), y, '#E8CB6A'); } end();
    begin('bread'); clear(); for (let y = 6; y < 12; y++) for (let x = 2; x < 14; x++) if (Math.hypot((x - 7.5) / 1.6, y - 9) < 3.2) px(x, y, y < 8 ? '#D9A55A' : '#B37A3A'); for (const x of [5, 8, 11]) px(x, 7, '#F0CB8A'); outline('#5A3A1A'); end();
    const meat = (n, a, b, cooked) => { begin(n); clear(); for (let y = 4; y < 13; y++) for (let x = 3; x < 13; x++) if (Math.hypot(x - 8, (y - 8) * 1.2) < 4.6) px(x, y, (x + y) % 5 === 0 ? b : a); if (!cooked) for (const [x, y] of [[6, 7], [9, 9], [7, 10]]) px(x, y, '#F2F0EC'); px(12, 12, '#E8E2D6'); px(13, 13, '#E8E2D6'); outline(cooked ? '#3A1E0E' : '#5A1A1A'); end(); };
    meat('raw_pork', '#F0A0A0', '#E07A7A'); meat('cooked_pork', '#B5733A', '#8E5426', 1); meat('raw_beef', '#C8302E', '#A02020'); meat('steak', '#7A4A26', '#5E3618', 1);
    begin('raw_chicken'); clear(); for (let y = 5; y < 13; y++) for (let x = 3; x < 12; x++) if (Math.hypot(x - 7, y - 9) < 4) px(x, y, '#F2D2BE'); line(10, 7, 13, 3, '#F2F0EC'); outline('#8A5A4A'); end();
    begin('cooked_chicken'); clear(); for (let y = 5; y < 13; y++) for (let x = 3; x < 12; x++) if (Math.hypot(x - 7, y - 9) < 4) px(x, y, (x + y) % 4 ? '#C98A4A' : '#A66A30'); line(10, 7, 13, 3, '#F2F0EC'); outline('#4A2A10'); end();
    begin('rotten_flesh'); clear(); for (let y = 4; y < 13; y++) for (let x = 3; x < 13; x++) if (Math.hypot(x - 8, (y - 8) * 1.2) < 4.6) px(x, y, pal(['#9A6A4A', '#6E8A3A', '#B07A5A'], [3, 2, 2])); outline('#3A2A1A'); end();
    begin('bone'); clear(); line(4, 12, 11, 5, '#ECE8DA', '#D2CCBA'); for (const [x, y] of [[3, 12], [4, 13], [3, 13], [11, 4], [12, 5], [12, 4]]) px(x, y, '#F6F2E6'); outline('#6A6458'); end();
    begin('gunpowder'); clear(); for (let i = 0; i < 40; i++) { const a = rnd() * 6.28, r = rnd() * 4.5; px(8 + Math.cos(a) * r, 10 + Math.sin(a) * r * .6, pal(['#5A5A5A', '#3A3A3A', '#7A7A7A'], [3, 2, 1])); } end();
    begin('leather'); clear(); for (let y = 3; y < 14; y++) for (let x = 3; x < 13; x++) if (!((x === 3 || x === 12) && (y === 3 || y === 13))) px(x, y, (x + y) % 3 ? '#A0623A' : '#8A5230'); outline('#4A2A14'); end();
    begin('feather'); clear(); line(3, 13, 12, 3, '#E8E8E8'); for (let i = 0; i < 7; i++) { px(6 + i, 10 - i, '#FFFFFF'); px(5 + i, 9 - i, '#DADADA'); } outline('#8A8A8A'); end();
    begin('arrow'); clear(); line(3, 12, 12, 3, '#8B6440'); for (const [x, y] of [[11, 3], [12, 4], [12, 3], [13, 2]]) px(x, y, '#C9CBD0'); for (const [x, y] of [[2, 12], [3, 13], [2, 13], [4, 13], [2, 11]]) px(x, y, '#F2F2F2'); end();
    // barsten: één patroon dat in 10 stappen groeit
    { seed = 4242; const pts = []; for (let b = 0; b < 9; b++) { let x = 7.5 + (rnd() - .5) * 2, y = 7.5 + (rnd() - .5) * 2, a = b / 9 * 6.28 + rnd() * .5; const delay = rnd() * 2, len = 4 + rnd() * 6;
        for (let s = 0; s < len; s++) { x += Math.cos(a); y += Math.sin(a); a += (rnd() - .5) * 1.1; pts.push([x, y, s + delay]); } }
      for (let k = 0; k < 10; k++) { begin('crack' + k); clear(); const lim = (k + 1) * 1.05; for (const [x, y, s] of pts) if (s < lim) { px(x, y, '#000000', 200); px(x + 1, y, '#000000', 70); } end(); } }
    const TC = { wood: ['#B88A57', '#7A5532', '#D6A873'], stone: ['#8E9095', '#5E6064', '#B4B6BB'], iron: ['#D5D6D8', '#8E9095', '#FFFFFF'], diamond: ['#4FE3D6', '#1E9C93', '#B8FFFA'] };
    for (const m in MATS) { const [c, dk, lt] = TC[m];
      begin(m + '_pickaxe'); clear(); line(3, 13, 9, 7, '#7A5532', '#5E4024'); line(3, 4, 8, 3, c); line(8, 3, 12, 7, c); line(12, 7, 13, 12, c); line(4, 5, 8, 4, dk); line(11, 8, 12, 12, dk); px(9, 4, lt); px(8, 3, lt); outline('#2A2A2A'); end();
      begin(m + '_axe'); clear(); line(3, 13, 10, 6, '#7A5532', '#5E4024'); for (let y = 2; y < 8; y++) for (let x = 8; x < 14; x++) if (x + y >= 12 && x - y <= 9 && !(x < 10 && y > 5)) px(x, y, x === 13 || y === 2 ? lt : y > 5 ? dk : c); outline('#2A2A2A'); end();
      begin(m + '_shovel'); clear(); line(3, 13, 9, 7, '#7A5532', '#5E4024'); for (let y = 2; y < 9; y++) for (let x = 8; x < 15; x++) if (Math.abs(x - 11.5) + Math.abs(y - 4.5) < 3.4) px(x, y, x + y < 14 ? lt : x + y > 16 ? dk : c); outline('#2A2A2A'); end();
      begin(m + '_sword'); clear(); line(4, 11, 13, 2, c); line(5, 11, 13, 3, dk); line(4, 10, 12, 2, lt); line(3, 9, 6, 12, '#5E4024'); line(2, 13, 3, 12, '#7A5532'); px(2, 14, '#5E4024'); outline('#2A2A2A'); end();
      begin(m + '_hoe'); clear(); line(3, 13, 10, 6, '#7A5532', '#5E4024'); line(7, 3, 11, 3, c); line(10, 4, 12, 4, dk); px(11, 5, c); px(12, 5, dk); outline('#2A2A2A'); end(); }
    const AC2 = { leather: ['#A0623A', '#6E3F22', '#C07A4A'], gold: ['#F2CF3D', '#B88A1E', '#FFF29A'], iron: ['#D5D6D8', '#8E9095', '#FFFFFF'], diamond: ['#4FE3D6', '#1E9C93', '#B8FFFA'] };
    const SHAPES = { helmet: ['................', '................', '................', '....########....', '...##########...', '..############..', '..############..', '..###......###..', '..##........##..', '..##........##..'],
      chestplate: ['................', '..####....####..', '..#####..#####..', '..############..', '..############..', '...##########...', '....########....', '....########....', '....########....', '....########....', '....########....', '....########....', '....########....'],
      leggings: ['................', '................', '...##########...', '...##########...', '...##########...', '...####..####...', '...####..####...', '...####..####...', '...####..####...', '...####..####...', '...####..####...', '...####..####...', '...####..####...'],
      boots: ['................', '................', '................', '................', '................', '................', '...###....###...', '...###....###...', '...###....###...', '..####....####..', '..####....####..', '..####....####..'] };
    for (const m in AMAT) { const [c, dk, lt] = AC2[m]; for (const p in SHAPES) { begin(m + '_' + p); clear(); SHAPES[p].forEach((row, y) => [...row].forEach((ch, x) => { if (ch === '#') px(x, y, x < 7 && y < 6 ? lt : (x + y) % 5 === 0 ? dk : c); })); outline('#2A2A2A'); end(); } }
    ATLAS = cv; return cv;
  }
  const tileUV = name => { const t = TI[name], c = t % COLS, r = Math.floor(t / COLS), eu = .4 / (COLS * 16), ev = .4 / (ROWS * 16); return [c / COLS + eu, (c + 1) / COLS - eu, 1 - (r + 1) / ROWS + ev, 1 - r / ROWS - ev]; };
  const tileURL = name => { const a = atlas(), c = document.createElement('canvas'); c.width = c.height = 16; const t = TI[name]; c.getContext('2d').drawImage(a, (t % COLS) * 16, Math.floor(t / COLS) * 16, 16, 16, 0, 0, 16, 16); return c.toDataURL(); };
  const ICONS = {};
  function icon(key) {
    if (ICONS[key]) return ICONS[key];
    const a = atlas(), c = document.createElement('canvas'); c.width = c.height = 48; const g = c.getContext('2d'); g.imageSmoothingEnabled = false;
    const src = n => { const t = TI[tileFor(n, true)]; return [(t % COLS) * 16, Math.floor(t / COLS) * 16]; };
    const b = BID[key] !== undefined ? BLK[BID[key]] : null;
    if (b && (!b.shape || b.shape === 'slab' || b.shape === 'farm')) {
      const face = (n, m, shade) => { const [x, y] = src(n); g.save(); g.setTransform(...m); g.drawImage(a, x, y, 16, 16, 0, 0, 16, 16); if (shade) { g.globalCompositeOperation = 'source-atop'; g.fillStyle = `rgba(0,0,0,${shade})`; g.fillRect(0, 0, 16, 16); } g.restore(); };
      face(b.t[0], [1.3, .65, -1.3, .65, 24, 2], 0); face(b.t[1], [1.3, .65, 0, 1.45, 3.2, 12.4], .22); face(b.t[1], [1.3, -.65, 0, 1.45, 24, 22.8], .4);
    } else { const [x, y] = src(b ? b.t[1] : key); g.drawImage(a, x, y, 16, 16, 4, 4, 40, 40); }
    return (ICONS[key] = c.toDataURL());
  }

  /* =============== spelerskins (eigen ontwerpen) =============== */
  const PSK = [
    { s: '#D8A27A', h: '#3B2516', e: '#2B4BB5', sh: '#4A5287', p: '#2C2F45', b: '#1C1C22', st: 0 },
    { s: '#F1C7A1', h: '#D9B35A', e: '#3C7A3C', sh: '#C0392B', p: '#34495E', b: '#3A2A1E', st: 1 },
    { s: '#8D5A3B', h: '#1A1210', e: '#3A2010', sh: '#27AE60', p: '#2D3436', b: '#EDEDED', st: 2 },
    { s: '#C68B5E', h: '#7A3E1D', e: '#2B4BB5', sh: '#F39C12', p: '#3D5A80', b: '#2A2A2A', st: 0 },
    { s: '#F5D3B5', h: '#B33A3A', e: '#2E7D32', sh: '#ECECEC', p: '#1F3A5F', b: '#B33A3A', st: 1 },
    { s: '#5C3A28', h: '#0E0E0E', e: '#1A1A1A', sh: '#8E44AD', p: '#222222', b: '#555555', st: 2 },
    { s: '#E8B58F', h: '#4A4A4A', e: '#4A6FB5', sh: '#16A085', p: '#6B4F2F', b: '#2A2A2A', st: 3 },
    { s: '#D9A066', h: '#2E2E2E', e: '#6B3A1E', sh: '#E84393', p: '#2C3E50', b: '#F2F2F2', st: 3 }
  ];
  const skinCv = {};
  function skinCanvases(i) {
    if (skinCv[i]) return skinCv[i];
    const S = PSK[i]; let sd = 101 + i * 7; const r = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
    const hx = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
    const cv = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d');
      const P = (x, y, col, f = 1) => { const [R, G, B] = hx(col), k = f * (.94 + r() * .09); g.fillStyle = `rgb(${Math.min(255, R * k) | 0},${Math.min(255, G * k) | 0},${Math.min(255, B * k) | 0})`; g.fillRect(x, y, 1, 1); }; draw(P, w, h); return c; };
    const cap = S.st === 3, capC = S.sh;
    const hairAt = (y, f) => cap ? (y < 2 ? [capC, .8] : null) : (y < f ? [S.h, 1] : null);
    const face = cv(8, 8, P => { for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { const hr = hairAt(y, S.st === 2 ? 1 : 2); P(x, y, hr ? hr[0] : S.s, hr ? hr[1] : 1); }
      if (cap) for (let x = 0; x < 8; x++) P(x, 2, capC, .6);
      if (S.st === 1) for (let y = 2; y < 6; y++) { P(0, y, S.h); P(7, y, S.h); }
      if (S.st === 0) { P(0, 2, S.h); P(7, 2, S.h); }
      P(1, 3, S.h, .85); P(2, 3, S.h, .85); P(5, 3, S.h, .85); P(6, 3, S.h, .85);
      P(1, 4, '#FFFFFF'); P(2, 4, S.e); P(5, 4, S.e); P(6, 4, '#FFFFFF');
      P(3, 5, S.s, .86); P(4, 5, S.s, .86); P(3, 6, '#8A4A3A'); P(4, 6, '#8A4A3A'); P(2, 6, S.s, .9); P(5, 6, S.s, .9); });
    const back = cv(8, 8, P => { const rows = cap ? 2 : S.st === 1 ? 8 : S.st === 0 ? 6 : 1; for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { if (cap && y < 2) P(x, y, capC, .8); else if (cap && y < 5) P(x, y, S.h); else P(x, y, y < rows ? S.h : S.s); } });
    const side = backLeft => cv(8, 8, P => { for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { const bx = backLeft ? x : 7 - x; let c = S.s, f = 1;
        if (cap && y < 2) { c = capC; f = .8; } else if (y < (S.st === 2 ? 1 : 2) || (S.st === 1 && y < 7 && bx < 5) || (S.st === 0 && y < 5 && bx < 3) || (cap && y < 5 && bx < 3)) c = S.h;
        P(x, y, c, f); } P(backLeft ? 4 : 3, 4, S.s, .82); });
    const top = cv(8, 8, P => { for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) P(x, y, cap ? capC : S.h, cap ? .8 : 1); });
    const bottom = cv(8, 8, P => { for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) P(x, y, S.s, .85); });
    const bodyF = cv(8, 12, P => { for (let y = 0; y < 12; y++) for (let x = 0; x < 8; x++) P(x, y, y === 11 ? S.p : S.sh, y === 11 ? .8 : (x === 0 || x === 7 ? .88 : 1)); P(3, 0, S.s); P(4, 0, S.s);
      if (i % 2) for (let x = 0; x < 8; x++) P(x, 5, S.sh, .78); else { P(3, 1, S.sh, .8); P(4, 1, S.sh, .8); } });
    const bodyB = cv(8, 12, P => { for (let y = 0; y < 12; y++) for (let x = 0; x < 8; x++) P(x, y, y === 11 ? S.p : S.sh, y === 11 ? .8 : .95); });
    const bodyS = cv(4, 12, P => { for (let y = 0; y < 12; y++) for (let x = 0; x < 4; x++) P(x, y, y === 11 ? S.p : S.sh, .9); });
    const bodyT = cv(8, 4, P => { for (let y = 0; y < 4; y++) for (let x = 0; x < 8; x++) P(x, y, S.sh); });
    const bodyU = cv(8, 4, P => { for (let y = 0; y < 4; y++) for (let x = 0; x < 8; x++) P(x, y, S.p, .8); });
    const arm = cv(4, 12, P => { for (let y = 0; y < 12; y++) for (let x = 0; x < 4; x++) P(x, y, y < 4 ? S.sh : S.s, y === 3 ? .82 : y > 9 ? .92 : 1); });
    const armT = cv(4, 4, P => { for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) P(x, y, S.sh); });
    const armU = cv(4, 4, P => { for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) P(x, y, S.s, .9); });
    const leg = cv(4, 12, P => { for (let y = 0; y < 12; y++) for (let x = 0; x < 4; x++) P(x, y, y < 10 ? S.p : S.b, y < 10 ? (x === 3 ? .88 : 1) : .95); });
    const legT = cv(4, 4, P => { for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) P(x, y, S.p); });
    const legU = cv(4, 4, P => { for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) P(x, y, S.b, .8); });
    // volgorde three.js BoxGeometry: +x, -x, +y, -y, +z (achter), -z (voor)
    return (skinCv[i] = { head: [side(true), side(false), top, bottom, back, face], body: [bodyS, bodyS, bodyT, bodyU, bodyB, bodyF], arm: [arm, arm, armT, armU, arm, arm], leg: [leg, leg, legT, legU, leg, leg] });
  }
  function drawSkin(c, i, arm) { if (!c) return; const S = skinCanvases(i), g = c.getContext('2d'); g.imageSmoothingEnabled = false; g.clearRect(0, 0, 16, 32);
    g.drawImage(S.head[5], 4, 0); g.drawImage(S.body[5], 4, 8); g.drawImage(S.arm[5], 0, 8); g.drawImage(S.arm[5], 12, 8); g.drawImage(S.leg[5], 4, 20); g.drawImage(S.leg[5], 8, 20);
    if (!arm) return; const mats = { l: 'leather', g: 'gold', i: 'iron', d: 'diamond' };
    const paint = (m, rects) => { const col = ACOL[mats[m]]; rects.forEach(([x, y, w, h]) => { for (let yy = y; yy < y + h; yy++) for (let xx = x; xx < x + w; xx++) { const s = .85 + ((xx * 7 + yy * 13) % 5) * .05; const [r, gg, b] = [1, 3, 5].map(o => parseInt(col.slice(o, o + 2), 16) * s | 0); g.fillStyle = `rgb(${r},${gg},${b})`; g.fillRect(xx, yy, 1, 1); } }); };
    if (arm[0] !== '-') paint(arm[0], [[4, 0, 8, 2], [4, 2, 1, 3], [11, 2, 1, 3]]);
    if (arm[1] !== '-') paint(arm[1], [[4, 8, 8, 10], [0, 8, 4, 4], [12, 8, 4, 4]]);
    if (arm[2] !== '-') paint(arm[2], [[4, 18, 8, 2], [4, 20, 4, 6], [8, 20, 4, 6]]);
    if (arm[3] !== '-') paint(arm[3], [[4, 28, 4, 4], [8, 28, 4, 4]]); }

  /* =============== geluid (eenvoudig, WebAudio) =============== */
  let AC = null;
  const sound = (type) => { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); const t = AC.currentTime, g = AC.createGain(); g.connect(AC.destination);
    if (type === 'hurt' || type === 'pop' || type === 'eat') { const o = AC.createOscillator(); o.type = type === 'hurt' ? 'square' : 'sine'; o.frequency.setValueAtTime(type === 'hurt' ? 180 : type === 'eat' ? 300 : 600 + Math.random() * 300, t); o.frequency.exponentialRampToValueAtTime(type === 'hurt' ? 90 : 200, t + .15); g.gain.setValueAtTime(type === 'pop' ? .05 : .08, t); g.gain.exponentialRampToValueAtTime(.001, t + .18); o.connect(g); o.start(t); o.stop(t + .2); return; }
    const len = type === 'boom' ? 1.2 : type === 'hit' || type === 'dig' ? .07 : .12, buf = AC.createBuffer(1, AC.sampleRate * len, AC.sampleRate), d = buf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, type === 'boom' ? 2 : 3);
    const s = AC.createBufferSource(), f = AC.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = type === 'boom' ? 600 : type === 'step' || type === 'dig' ? 900 : 1800; s.buffer = buf; s.connect(f); f.connect(g); g.gain.value = type === 'boom' ? .5 : type === 'step' ? .03 : type === 'dig' ? .05 : .12; s.start(t); } catch (e) {} };

  /* =============== CSS =============== */
  const svgURI = s => 'data:image/svg+xml,' + encodeURIComponent(s);
  const ARROW = c => svgURI(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 22 16" shape-rendering="crispEdges"><path d="M0 6h14V1h2v1h1v1h1v1h1v1h1v1h1v2h-1v1h-1v1h-1v1h-1v1h-1v1h-2v-5H0z" fill="${c}"/></svg>`);
  const FLAME = c => svgURI(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14 14" shape-rendering="crispEdges"><path d="M6 0h1v1h1v2h1v1h1v1h1v1h1v4h-1v2h-1v1H9v1H5v-1H4v-1H3V9H2V6h1V5h1V3h1V1h1z" fill="${c}"/></svg>`);
  const SKULL = svgURI(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 8" shape-rendering="crispEdges"><path d="M1 0h6v1h1v4H7v1H6v2H2V6H1V5H0V1h1z" fill="#EDEDED"/><path d="M1 2h2v2H1zM5 2h2v2H5zM3 4h2v1H3zM3 6h1v1H3zM5 6h1v1H5z" fill="#3A0A0A"/></svg>`);
  const PERSON = svgURI(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 8" shape-rendering="crispEdges"><path d="M2 0h4v3H2zM1 4h6v4H1z" fill="#fff"/></svg>`);
  /* stijl staat in css/world.css (gelinkt in de pagina) */
  const ensureCSS = () => { const r = document.documentElement.style; if (r.getPropertyValue('--bw-img-person')) return; r.setProperty('--bw-img-person',`url("${PERSON}")`);r.setProperty('--bw-img-skull',`url("${SKULL}")`);r.setProperty('--bw-img-arrow-off',`url("${ARROW('#8B8B8B')}")`);r.setProperty('--bw-img-arrow-on',`url("${ARROW('#FFFFFF')}")`);r.setProperty('--bw-img-flame-off',`url("${FLAME('#8B8B8B')}")`);r.setProperty('--bw-img-flame-on',`url("${FLAME('#F39B2A')}")`); };
  const CHEST = svgURI('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 9 9" shape-rendering="crispEdges"><path d="M1 0h2v1h3V0h2v1h1v3H8v5H1V4H0V1h1z" fill="#1a1a1a"/><path d="M1 1h2v1h3V1h2v2H7v5H2V3H1z" fill="#D5D6D8"/><path d="M2 3h1v4H2z" fill="#fff"/></svg>');
  const CHEST_E = svgURI('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 9 9" shape-rendering="crispEdges"><path d="M1 0h2v1h3V0h2v1h1v3H8v5H1V4H0V1h1z" fill="#1a1a1a"/><path d="M1 1h2v1h3V1h2v2H7v5H2V3H1z" fill="#3a3a3a"/></svg>');
  const HEART = svgURI('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 9 9" shape-rendering="crispEdges"><path d="M1 1h2v1h1v1h1V2h1V1h2v1h1v3H8v1H7v1H6v1H5v1H4V8H3V7H2V6H1V5H0V2h1z" fill="#1a0505"/><path d="M1 2h2v1h1v1h1V3h1V2h2v3H7v1H6v1H5v1H4V7H3V6H2V5H1z" fill="#E3262A"/><path d="M2 2h1v1H2z" fill="#FFB3B3"/></svg>');
  const HEART_E = svgURI('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 9 9" shape-rendering="crispEdges"><path d="M1 1h2v1h1v1h1V2h1V1h2v1h1v3H8v1H7v1H6v1H5v1H4V8H3V7H2V6H1V5H0V2h1z" fill="#1a0505"/><path d="M1 2h2v1h1v1h1V3h1V2h2v3H7v1H6v1H5v1H4V7H3V6H2V5H1z" fill="#3a1f1f"/></svg>');
  const FOODI = svgURI('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 9 9" shape-rendering="crispEdges"><path d="M4 0h3v1h1v3H7v1H6v1H5v1H3v1H2v1H0V7h1V6h1V4h1V2h1z" fill="#2a1505"/><path d="M4 1h3v3H6v1H5v1H3V5H2V4h1V2h1z" fill="#C8792E"/><path d="M5 1h1v1H5z" fill="#F2B36B"/><path d="M1 7h1v1H1zM2 6h1v1H2z" fill="#EFE6D2"/></svg>');
  const FOODI_E = svgURI('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 9 9" shape-rendering="crispEdges"><path d="M4 0h3v1h1v3H7v1H6v1H5v1H3v1H2v1H0V7h1V6h1V4h1V2h1z" fill="#2a1505"/><path d="M4 1h3v3H6v1H5v1H3V5H2V4h1V2h1z" fill="#4a3320"/></svg>');

  /* =============== mob-skins (8×8 pixelart per vlak) =============== */
  function mobSkins(THREE) {
    const mk = (draw, w = 8, h = 8) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; draw((x, y, col) => { g.fillStyle = col; g.fillRect(x, y, 1, 1); }, r); const t = new THREE.CanvasTexture(c); t.magFilter = t.minFilter = THREE.NearestFilter; t.colorSpace = THREE.SRGBColorSpace; return t; };
    const noise = (cols) => mk((p, r) => { for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) p(x, y, cols[r() * cols.length | 0]); });
    const face = (base, f) => mk((p, r) => { for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) p(x, y, base[r() * base.length | 0]); f(p); });
    const S = {};
    S.pig = { body: noise(['#F0A5A2', '#EC9C99', '#F4B0AD']), head: noise(['#F0A5A2', '#EC9C99']), face: face(['#F0A5A2', '#EC9C99'], p => { p(1, 3, '#fff'); p(2, 3, '#111'); p(5, 3, '#111'); p(6, 3, '#fff'); for (let x = 2; x < 6; x++) for (let y = 5; y < 7; y++) p(x, y, '#E07F7C'); p(3, 5, '#7A2A2A'); p(4, 5, '#7A2A2A'); }), leg: noise(['#E7928F', '#F0A5A2']) };
    S.cow = { body: mk((p) => { for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) p(x, y, (n2(x / 2.5, y / 2.5, 3) > .55) ? '#F2F2F0' : '#3A2A20'); }), head: noise(['#3A2A20', '#45332A']),
      face: face(['#3A2A20', '#45332A'], p => { p(1, 2, '#fff'); p(2, 2, '#111'); p(5, 2, '#111'); p(6, 2, '#fff'); for (let x = 2; x < 6; x++) for (let y = 5; y < 8; y++) p(x, y, '#C9A48A'); p(3, 6, '#3A2A20'); p(4, 6, '#3A2A20'); }), leg: noise(['#3A2A20', '#F2F2F0']) };
    S.sheep = { body: noise(['#EDEDED', '#E2E2E2', '#F7F7F7', '#D8D8D8']), head: noise(['#CBB49A', '#BFA88E']), face: face(['#CBB49A', '#BFA88E'], p => { p(1, 3, '#fff'); p(2, 3, '#111'); p(5, 3, '#111'); p(6, 3, '#fff'); p(3, 6, '#E8B0B0'); p(4, 6, '#E8B0B0'); }), leg: noise(['#CBB49A', '#BFA88E']) };
    S.chicken = { body: noise(['#F5F5F5', '#E8E8E8']), head: noise(['#F5F5F5']), face: face(['#F5F5F5'], p => { p(1, 2, '#111'); p(6, 2, '#111'); for (let x = 2; x < 6; x++) { p(x, 4, '#F2B33A'); } p(3, 6, '#D42A2A'); p(4, 6, '#D42A2A'); p(3, 5, '#D42A2A'); p(4, 5, '#D42A2A'); }), leg: noise(['#F2B33A']) };
    S.zombie = { body: noise(['#2E9C9C', '#2A8F8F', '#33A8A8']), head: noise(['#4C8A3A', '#467F35', '#558F40']), face: face(['#4C8A3A', '#467F35', '#558F40'], p => { p(1, 3, '#111'); p(2, 3, '#111'); p(5, 3, '#111'); p(6, 3, '#111'); for (let x = 2; x < 6; x++) p(x, 6, '#2C4A22'); }), leg: noise(['#3A3F9A', '#343890']), arm: noise(['#4C8A3A', '#467F35']) };
    S.skeleton = { body: noise(['#C9C9C9', '#B8B8B8', '#D6D6D6']), head: noise(['#C9C9C9', '#BEBEBE']), face: face(['#C9C9C9', '#BEBEBE'], p => { for (const [x, y] of [[1, 3], [2, 3], [5, 3], [6, 3], [1, 4], [6, 4]]) p(x, y, '#222'); for (let x = 2; x < 6; x++) p(x, 6, '#555'); p(3, 5, '#333'); p(4, 5, '#333'); }), leg: noise(['#C9C9C9', '#B0B0B0']), arm: noise(['#C9C9C9', '#B0B0B0']) };
    S.creeper = { body: noise(['#4CAF3E', '#5CC24A', '#3E9632', '#7AD36A', '#2F7A26']), head: noise(['#4CAF3E', '#5CC24A', '#3E9632', '#7AD36A']),
      face: face(['#4CAF3E', '#5CC24A', '#3E9632', '#7AD36A'], p => { for (const [x, y] of [[1, 2], [2, 2], [1, 3], [2, 3], [5, 2], [6, 2], [5, 3], [6, 3], [3, 4], [4, 4], [2, 5], [3, 5], [4, 5], [5, 5], [2, 6], [5, 6]]) p(x, y, '#111'); }), leg: noise(['#4CAF3E', '#3E9632']) };
    return S;
  }

  /* =============== mount =============== */
  function mount(root) {
    ensureCSS();
    root.classList.add('bw'); root.tabIndex = 0;
    root.style.setProperty('--stone', `url(${tileURL('stone')})`);
    root.innerHTML = `<canvas class="bw-c"></canvas><div class="uw"></div><div class="x"></div><div class="info"></div><div class="net" hidden><i></i><b>1</b></div><div class="toast"></div><div class="itemname"></div><div class="hurt"></div><div class="dim"></div>
<div class="hud"><div class="air"></div><div class="bars"><span class="ar"></span></div><div class="bars"><span class="hp"></span><span class="fd"></span></div><div class="hot"></div></div>
<div class="over menu"><div class="logo">Blokwereld</div><div class="who"><button class="mcb prev" aria-label="Vorige skin" title="Vorige skin">◀</button><canvas width="16" height="32"></canvas><button class="mcb next" aria-label="Volgende skin" title="Volgende skin">▶</button></div><input class="nm" maxlength="16" placeholder="Naam" aria-label="Naam"><button class="mcb wide go" aria-label="Spelen" title="Spelen" disabled>▶</button></div>
<div class="over dead" hidden><div class="skull"></div><button class="mcb wide respawn" aria-label="Opnieuw" title="Opnieuw">↻</button></div>
<div class="ui" hidden></div><div class="cursor" hidden></div><div class="tip" hidden></div>`;
    const $ = s => root.querySelector(s);
    const canvas = $('canvas.bw-c'), menuEl = $('.menu'), deadEl = $('.dead'), uiEl = $('.ui'), curEl = $('.cursor'), tipEl = $('.tip');
    let alive = true, raf = 0, cleanup = [];
    const on = (t, ev, fn, o) => { t.addEventListener(ev, fn, o); cleanup.push(() => t.removeEventListener(ev, fn, o)); };
    const toast = t => { const e = $('.toast'); e.textContent = t; e.classList.add('on'); clearTimeout(e._t); e._t = setTimeout(() => e.classList.remove('on'), 2200); };

    let save = {}; try { save = JSON.parse(localStorage.getItem(STORE) || '{}'); } catch (e) {}
    let inv = save.inv || Array(36).fill(null), armor = save.armor || Array(4).fill(null);
    const armorPts = () => armor.reduce((a, s) => a + (s && ARMOR[s.k] ? ARMOR[s.k].pts : 0), 0);
    const armorStr = () => armor.map(s => s && ARMOR[s.k] ? ARMOR[s.k].mat[0] : '-').join('');
    let spawn = save.spawn || null, timeOffset = save.time ?? 120, edits = save.edits || {}, furnaces = save.furn || {}, chests = save.chests || {}, crops = save.crops || {};
    let sel = 0, hp = save.hp ?? 20, food = save.food ?? 20, playerName = save.name || ('Speler' + (Math.random() * 900 + 100 | 0)), skinIdx = save.skin ?? (Math.random() * PSK.length | 0);
    $('.nm').value = playerName; drawSkin(menuEl.querySelector('canvas'), skinIdx, armorStr());
    let P = null;
    const persist = () => { try { localStorage.setItem(STORE, JSON.stringify({ inv, armor, spawn, time: timeOffset, edits, furn: furnaces, chests, crops, hp, food, name: playerName, skin: skinIdx, pos: P && P.ready ? [P.x, P.y, P.z] : save.pos })); } catch (e) {} };

    const add = (k, n = 1, d) => { if (!k) return 0; const before = n;
      for (let i = 0; i < 36 && n > 0; i++) { const s = inv[i]; if (s && s.k === k && s.n < maxStack(k)) { const m = Math.min(n, maxStack(k) - s.n); s.n += m; n -= m; } }
      for (let i = 0; i < 36 && n > 0; i++) if (!inv[i]) { const m = Math.min(n, maxStack(k)); inv[i] = { k, n: m }; if (DUR(k)) inv[i].d = d ?? DUR(k); n -= m; }
      drawHot(); if (n < before) sound('pop'); return n; };
    const slotHTML = (s, id, cls = '') => `<div class="slot ${cls}" data-s="${id}">${s ? `<img src="${icon(s.k)}" alt="">${s.n > 1 ? `<b>${s.n}</b>` : ''}${DUR(s.k) && s.d < DUR(s.k) ? `<u><i style="width:${s.d / DUR(s.k) * 100}%;--d:hsl(${s.d / DUR(s.k) * 120},80%,50%)"></i></u>` : ''}` : ''}</div>`;
    let heldChanged = true;
    const drawHot = () => { $('.hot').innerHTML = inv.slice(0, 9).map((s, i) => slotHTML(s, 'i' + i)).join(''); $('.hot').children[sel].classList.add('on'); heldChanged = true; };
    const drawBars = () => { const h = Math.ceil(hp), f = Math.ceil(food);
      $('.hp').innerHTML = Array.from({ length: 10 }, (_, i) => `<i style="background-image:url('${h >= i * 2 + 1 ? HEART : HEART_E}');${h === i * 2 + 1 ? 'clip-path:inset(0 50% 0 0)' : ''}"></i>`).join('');
      const ap = armorPts(); $('.ar').innerHTML = ap ? Array.from({ length: 10 }, (_, i) => `<i style="background-image:url('${ap >= i * 2 + 1 ? CHEST : CHEST_E}');${ap === i * 2 + 1 ? 'clip-path:inset(0 50% 0 0)' : ''}"></i>`).join('') : '';
      $('.fd').innerHTML = Array.from({ length: 10 }, (_, i) => `<i style="background-image:url('${f >= 20 - i * 2 - 1 ? FOODI : FOODI_E}')"></i>`).join(''); };
    const showName = () => { const s = inv[sel], e = $('.itemname'); e.textContent = s ? nameOf(s.k) : ''; e.classList.add('on'); clearTimeout(e._t); e._t = setTimeout(() => e.classList.remove('on'), 1500); };
    drawHot(); drawBars();

    let started = false, locked = false, lockOk = true, uiOpen = null, dead = false, onSkinChange = () => {};
    const onArmorChange = () => { drawBars(); persist(); };
    const menuOpen = () => !menuEl.hidden;
    const playing = () => started && !dead && !menuOpen() && (locked || (!lockOk && document.activeElement === root)) && !uiOpen;
    const capture = () => started && !menuOpen() && (locked || uiOpen || (!lockOk && document.activeElement === root));
    const setLenis = () => { if (capture()) root.setAttribute('data-lenis-prevent', ''); else root.removeAttribute('data-lenis-prevent'); };
    const lock = () => { root.focus({ preventScroll: true }); if (!lockOk) return; try { const r = canvas.requestPointerLock(); if (r && r.catch) r.catch(() => { lockOk = false; }); } catch (e) { lockOk = false; } };
    const showMenu = () => { menuEl.hidden = false; menuEl.classList.toggle('pause', started); $('.nm').value = playerName; drawSkin(menuEl.querySelector('canvas'), skinIdx, armorStr()); setLenis(); };
    const applyName = () => { const v = $('.nm').value.trim().slice(0, 16); if (v) playerName = v; };
    on(menuEl.querySelector('.prev'), 'click', e => { e.stopPropagation(); skinIdx = (skinIdx + PSK.length - 1) % PSK.length; drawSkin(menuEl.querySelector('canvas'), skinIdx, armorStr()); onSkinChange(); persist(); });
    on(menuEl.querySelector('.next'), 'click', e => { e.stopPropagation(); skinIdx = (skinIdx + 1) % PSK.length; drawSkin(menuEl.querySelector('canvas'), skinIdx, armorStr()); onSkinChange(); persist(); });
    on($('.nm'), 'keydown', e => { if (e.key === 'Enter') menuEl.querySelector('.go').click(); });
    on(menuEl, 'mousedown', e => e.stopPropagation());

    import(THREE_URL).then(THREE => {
      if (!alive) return;
      menuEl.querySelector('.go').disabled = false;
      const renderer = new THREE.WebGLRenderer({ canvas, antialias: false }); renderer.autoClear = false;
      renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
      const scene = new THREE.Scene();
      const skyDay = new THREE.Color(0x87B4FF), skyNight = new THREE.Color(0x070A1A), skySet = new THREE.Color(0xF08A4E), sky = new THREE.Color();
      scene.fog = new THREE.Fog(sky, VIEW * CH * .55, VIEW * CH * .95);
      const cam = new THREE.PerspectiveCamera(75, 1, .05, 500);
      const tex = new THREE.CanvasTexture(atlas()); tex.magFilter = tex.minFilter = THREE.NearestFilter; tex.generateMipmaps = false; tex.colorSpace = THREE.SRGBColorSpace;
      // licht: attribuut light = (zonlicht, bloklicht); dag-factor als uniform
      const DAYU = { value: 1 };
      const lit = m => { m.onBeforeCompile = sh => { sh.uniforms.uDay = DAYU;
        sh.vertexShader = 'attribute vec2 light;\nvarying vec2 vL;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vL = light;');
        sh.fragmentShader = 'uniform float uDay;\nvarying vec2 vL;\n' + sh.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\n float lv = max(vL.x * uDay, vL.y); diffuseColor.rgb *= max(lv, 0.035) * vec3(1.0, 1.0 - 0.08 * step(vL.x * uDay, vL.y) , 1.0 - 0.18 * step(vL.x * uDay, vL.y));'); }; return m; };
      const mat = lit(new THREE.MeshBasicMaterial({ map: tex, vertexColors: true, alphaTest: .5 }));
      const cmat = lit(new THREE.MeshBasicMaterial({ map: tex, vertexColors: true, alphaTest: .5, side: THREE.DoubleSide }));
      const wmat = lit(new THREE.MeshBasicMaterial({ map: tex, vertexColors: true, transparent: true, opacity: .78, depthWrite: false }));
      const itemMat = new THREE.MeshBasicMaterial({ map: tex, vertexColors: true, alphaTest: .5, side: THREE.DoubleSide });
      const LV = Array.from({ length: 16 }, (_, i) => Math.pow(.8, 15 - i));

      /* ---------- chunks ---------- */
      const chunks = new Map(), ck = (cx, cz) => cx + ',' + cz;
      let lastC = null;
      const chunkOf = (x, z) => { const cx = Math.floor(x / CH), cz = Math.floor(z / CH); if (lastC && lastC.cx === cx && lastC.cz === cz) return lastC; const c = chunks.get(ck(cx, cz)); if (c) lastC = c; return c; };
      const get = (x, y, z) => { if (y < 0) return BID.bedrock; if (y >= H) return 0; const c = chunkOf(x, z); if (!c) return -1; return c.d[(x - c.cx * CH) + CH * ((z - c.cz * CH) + CH * y)]; };
      const torchesOf = c => { const t = []; for (let i = 0; i < c.d.length; i++) if (c.d[i] === BID.torch) { const y = Math.floor(i / 256), r = i % 256; t.push([c.cx * CH + r % 16, y, c.cz * CH + (r >> 4)]); } return t; };
      const blocksSky = v => v && (opaque(v) || BLK[v].leaf || BLK[v].liquid);
      function calcHM(c) { for (let z = 0; z < CH; z++) for (let x = 0; x < CH; x++) calcHMcol(c, x, z); }
      function calcHMcol(c, lx, lz) { let y = H - 1; for (; y > 0; y--) if (blocksSky(c.d[lx + CH * (lz + CH * y)])) break; c.hm[lx + lz * CH] = y; }
      const ensure = (cx, cz) => { const k = ck(cx, cz); let c = chunks.get(k); if (c) return c;
        c = { cx, cz, d: generate(cx, cz), mesh: null, wmesh: null, cmesh: null, dirty: true, torches: [], hm: new Uint8Array(256) };
        const e = edits[k]; if (e) for (const lk in e) { const [x, y, z] = lk.split('_').map(Number); c.d[x + CH * (z + CH * y)] = e[lk]; }
        c.torches = torchesOf(c); calcHM(c);
        chunks.set(k, c); if (net) net.watch(k);
        for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const n = chunks.get(ck(cx + a, cz + b)); if (n && n.torches.length) n.dirty = true; }
        return c; };
      const topAt = (x, z) => { const c = chunkOf(x, z); if (!c) return H; return c.hm[(x - c.cx * CH) + (z - c.cz * CH) * CH]; };
      const skyL = (x, y, z) => { const t = topAt(x, z); return y > t ? 15 : Math.max(0, 13 - (t - y) * 2); };
      const blockL = (x, y, z, near) => { let m = 0; for (const t of near) { const d = Math.abs(t[0] - x) + Math.abs(t[1] - y) + Math.abs(t[2] - z); if (d < 14 && 14 - d > m) m = 14 - d; } return m; };
      const nearTorches = (cx, cz) => { const out = []; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const n = chunks.get(ck(cx + a, cz + b)); if (n) out.push(...n.torches); } return out; };
      const lightAt = (x, y, z) => { const fx = Math.floor(x), fy = Math.floor(y), fz = Math.floor(z), c = chunkOf(fx, fz); const near = c ? nearTorches(c.cx, c.cz) : []; return Math.max(LV[skyL(fx, fy, fz)] * DAYU.value, LV[blockL(fx, fy, fz, near)]); };

      const FACES = [
        { d: [1, 0, 0], c: [[1, 0, 0], [1, 1, 0], [1, 1, 1], [1, 0, 1]], s: .8, k: 1 },
        { d: [-1, 0, 0], c: [[0, 0, 1], [0, 1, 1], [0, 1, 0], [0, 0, 0]], s: .8, k: 1 },
        { d: [0, 1, 0], c: [[0, 1, 1], [1, 1, 1], [1, 1, 0], [0, 1, 0]], s: 1, k: 0 },
        { d: [0, -1, 0], c: [[0, 0, 0], [1, 0, 0], [1, 0, 1], [0, 0, 1]], s: .5, k: 2 },
        { d: [0, 0, 1], c: [[1, 0, 1], [1, 1, 1], [0, 1, 1], [0, 0, 1]], s: .9, k: 1 },
        { d: [0, 0, -1], c: [[0, 0, 0], [0, 1, 0], [1, 1, 0], [1, 0, 0]], s: .7, k: 1 }
      ];
      const AO = [.45, .64, .83, 1];
      function meshChunk(c) {
        const o = { p: [], c: [], u: [], l: [], i: [] }, w = { p: [], c: [], u: [], l: [], i: [] }, x2 = { p: [], c: [], u: [], l: [], i: [] };
        const X0 = c.cx * CH, Z0 = c.cz * CH, near = nearTorches(c.cx, c.cz);
        const bio = new Array(256); for (let lz = 0; lz < CH; lz++) for (let lx = 0; lx < CH; lx++) bio[lx + lz * CH] = column(X0 + lx, Z0 + lz).biome;
        const quad = (t, pts, uv, cols, sl, bl, flip, tn = ONE) => { const b = t.p.length / 3; for (let k = 0; k < 4; k++) { t.p.push(pts[k][0], pts[k][1], pts[k][2]); t.u.push(uv[k][0], uv[k][1]); t.c.push(cols[k] * tn[0], cols[k] * tn[1], cols[k] * tn[2]); t.l.push(sl, bl); }
          if (flip) t.i.push(b + 1, b + 2, b + 3, b + 1, b + 3, b); else t.i.push(b, b + 1, b + 2, b, b + 2, b + 3); };
        const op = (x, y, z) => { const v = get(x, y, z); return v === -1 ? 1 : opaque(v) ? 1 : 0; };
        for (let y = 0; y < H; y++) for (let lz = 0; lz < CH; lz++) for (let lx = 0; lx < CH; lx++) {
          const id = c.d[lx + CH * (lz + CH * y)]; if (!id) continue;
          const b = BLK[id], x = X0 + lx, z = Z0 + lz, bm = bio[lx + lz * CH], gt = GRASS_L[bm] || GRASS_L.plains;
          const ft = b.tint === 1 ? (b.leaf ? (LEAF_L[bm] || LEAF_L.plains) : gt) : ONE;
          if (b.shape === 'cross') { const [u0, u1, v0, v1] = tileUV(b.t[0]), sl = LV[skyL(x, y, z)], bl = LV[blockL(x, y, z, near)], one = [1, 1, 1, 1], uv = [[u0, v0], [u0, v1], [u1, v1], [u1, v0]], e = .15;
            quad(x2, [[x + e, y, z + e], [x + e, y + 1, z + e], [x + 1 - e, y + 1, z + 1 - e], [x + 1 - e, y, z + 1 - e]], uv, one, sl, bl, false, ft);
            quad(x2, [[x + e, y, z + 1 - e], [x + e, y + 1, z + 1 - e], [x + 1 - e, y + 1, z + e], [x + 1 - e, y, z + e]], uv, one, sl, bl, false, ft); continue; }
          if (b.shape === 'torch') { const [u0, u1, v0, v1] = tileUV('torch'), uu0 = u0 + (u1 - u0) * 7 / 16, uu1 = u0 + (u1 - u0) * 9 / 16, vv1 = v0 + (v1 - v0) * 10 / 16, a = 7 / 16, e = 9 / 16, t = 10 / 16, L = [1, 1, 1, 1];
            const s4 = p => quad(o, p, [[uu0, v0], [uu0, vv1], [uu1, vv1], [uu1, v0]], L, 1, 1);
            s4([[x + e, y, z + a], [x + e, y + t, z + a], [x + e, y + t, z + e], [x + e, y, z + e]]); s4([[x + a, y, z + e], [x + a, y + t, z + e], [x + a, y + t, z + a], [x + a, y, z + a]]);
            s4([[x + e, y, z + e], [x + e, y + t, z + e], [x + a, y + t, z + e], [x + a, y, z + e]]); s4([[x + a, y, z + a], [x + a, y + t, z + a], [x + e, y + t, z + a], [x + e, y, z + a]]);
            const tv0 = v0 + (v1 - v0) * 8 / 16; quad(o, [[x + a, y + t, z + e], [x + e, y + t, z + e], [x + e, y + t, z + a], [x + a, y + t, z + a]], [[uu0, tv0], [uu1, tv0], [uu1, vv1], [uu0, vv1]], L, 1, 1); continue; }
          const top = b.shape === 'slab' ? 9 / 16 : b.shape === 'farm' ? 15 / 16 : b.liquid && get(x, y + 1, z) !== id ? 14 / 16 : 1;
          for (const f of FACES) {
            const nx = x + f.d[0], ny = y + f.d[1], nz = z + f.d[2], n = get(nx, ny, nz);
            if (n === -1) continue;
            if (b.liquid) { if (n === id || opaque(n) || n === BID.ice) continue; }
            else if (b.shape) { if (f.d[1] < 0 && opaque(n)) continue; if (f.d[1] === 0 && opaque(n)) continue; }
            else { if (opaque(n) || (n === id && (b.glass || b.leaf))) continue; if (n > 0 && BLK[n].leaf && b.leaf) continue; }
            const [u0, u1, v0, v1] = tileUV(b.t[f.k]);
            const vt = f.k === 1 && top < 1 ? v0 + (v1 - v0) * top : v1;
            const pts = f.c.map(cc => [x + cc[0], y + (cc[1] ? top : 0), z + cc[2]]);
            const cols = [];
            for (const cc of f.c) {
              if (b.liquid || b.shape) { cols.push(f.s); continue; }
              const ax = [0, 1, 2].filter(i => f.d[i] === 0), base = [nx, ny, nz], s1 = [0, 0, 0], s2 = [0, 0, 0]; s1[ax[0]] = cc[ax[0]] ? 1 : -1; s2[ax[1]] = cc[ax[1]] ? 1 : -1;
              const A = op(base[0] + s1[0], base[1] + s1[1], base[2] + s1[2]), B = op(base[0] + s2[0], base[1] + s2[1], base[2] + s2[2]), C = op(base[0] + s1[0] + s2[0], base[1] + s1[1] + s2[1], base[2] + s1[2] + s2[2]);
              cols.push(f.s * AO[A && B ? 0 : 3 - (A + B + C)]); }
            const tn = b.liquid ? (WATER_L[bm] || ONE) : b.tint === 'top' ? (f.k === 0 ? gt : ONE) : ft;
            const ly = b.shape && f.d[1] > 0 ? y : ny;
            quad(b.liquid ? w : o, pts, [[u0, v0], [u0, vt], [u1, vt], [u1, v0]], cols, LV[skyL(nx, ly, nz)], LV[blockL(nx, ly, nz, near)], cols[0] + cols[2] < cols[1] + cols[3], tn);
          }
        }
        const build = (t, m) => { if (!t.p.length) return null; const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(t.p, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(t.c, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(t.u, 2)); g.setAttribute('light', new THREE.Float32BufferAttribute(t.l, 2)); g.setIndex(t.i); const me = new THREE.Mesh(g, m); scene.add(me); return me; };
        for (const m of [c.mesh, c.wmesh, c.cmesh]) if (m) { scene.remove(m); m.geometry.dispose(); }
        c.mesh = build(o, mat); c.wmesh = build(w, wmat); c.cmesh = build(x2, cmat); if (c.wmesh) c.wmesh.renderOrder = 1; c.dirty = false;
      }
      const markDirty = (x, z, r = 1) => { const cx0 = Math.floor((x - r) / CH), cx1 = Math.floor((x + r) / CH), cz0 = Math.floor((z - r) / CH), cz1 = Math.floor((z + r) / CH);
        for (let a = cx0; a <= cx1; a++) for (let b = cz0; b <= cz1; b++) { const c = chunks.get(ck(a, b)); if (c) c.dirty = true; } };
      // wat een blok laat vallen
      const dropsOf = id => { const b = BLK[id]; if (b.crop !== undefined) return b.crop === 3 ? [['wheat', 1], ['seeds', 1 + (Math.random() * 2 | 0)]] : [['seeds', 1]];
        if (id === BID.tall_grass) return Math.random() < .15 ? [['seeds', 1]] : [];
        if (id === BID.dead_bush) return [['stick', Math.random() * 3 | 0]];
        const dr = b.drop === undefined ? b.k : b.drop; return dr ? [[dr, 1]] : []; };
      const dropBlock = (id, x, y, z) => { for (const [k, n] of dropsOf(id)) spawnDrop(k, n, undefined, x + .5, y + .4, z + .5); };
      const setBlock = (x, y, z, id, remote) => { if (y < 1 || y >= H) return; const c = chunkOf(x, z); if (!c) return; const lx = x - c.cx * CH, lz = z - c.cz * CH, i = lx + CH * (lz + CH * y), old = c.d[i];
        c.d[i] = id; const k = ck(c.cx, c.cz), lk = lx + '_' + y + '_' + lz; (edits[k] = edits[k] || {})[lk] = id;
        if (old === BID.torch || id === BID.torch) { c.torches = torchesOf(c); markDirty(x, z, 14); } else markDirty(x, z, 1);
        const hmBefore = c.hm[lx + lz * CH]; calcHMcol(c, lx, lz); if (hmBefore !== c.hm[lx + lz * CH]) markDirty(x, z, 1);
        const pk = x + ',' + y + ',' + z; if ((BLK[id] && BLK[id].crop !== undefined && BLK[id].crop < 3) || id === BID.sapling || id === BID.sugar_cane) crops[pk] = 1; else delete crops[pk];
        if (!remote && net) net.edit(k, lk, id);
        if (!remote) { const above = get(x, y + 1, z);
          if (id === 0 && above > 0 && BLK[above].fall) fallFrom(x, y + 1, z);
          if (id > 0 && BLK[id].fall && get(x, y - 1, z) === 0) fallFrom(x, y, z);
          if ((id === 0 || id === BID.water) && above > 0 && (BLK[above].shape === 'cross' || BLK[above].shape === 'torch' || above === BID.cactus)) { setBlock(x, y + 1, z, 0); dropBlock(above, x, y + 1, z); } } };
      const fallFrom = (x, y, z) => { const id = get(x, y, z); let ty = y; while (ty > 1 && (get(x, ty - 1, z) === 0 || (get(x, ty - 1, z) > 0 && (BLK[get(x, ty - 1, z)].liquid || BLK[get(x, ty - 1, z)].shape === 'cross')))) ty--; if (ty !== y) { setBlock(x, y, z, 0); setBlock(x, ty, z, id); } };

      /* ---------- hemel ---------- */
      const sun = new THREE.Mesh(new THREE.PlaneGeometry(16, 16), new THREE.MeshBasicMaterial({ color: 0xFFF4C0, fog: false }));
      const moon = new THREE.Mesh(new THREE.PlaneGeometry(11, 11), new THREE.MeshBasicMaterial({ color: 0xE6ECF6, fog: false }));
      scene.add(sun, moon);
      const stars = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(Array.from({ length: 900 }, (_, i) => { const a = h2(i, 1, 5) * 6.28, b = Math.acos(h2(i, 2, 5) * 2 - 1); return [Math.cos(a) * Math.sin(b) * 300, Math.abs(Math.cos(b)) * 300, Math.sin(a) * Math.sin(b) * 300][i % 3]; }), 3)), new THREE.PointsMaterial({ color: 0xffffff, size: 1.2, sizeAttenuation: false, fog: false, transparent: true }));
      scene.add(stars);
      const cloudM = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .82, fog: false }), cloudG = new THREE.Group();
      { const pos = [], idx = []; let o = 0; for (let i = 0; i < 48; i++) for (let j = 0; j < 48; j++) if (n2(i / 4, j / 4, 61) > .62) { const b = new THREE.BoxGeometry(12, 4, 12); b.translate(i * 12 - 288, 0, j * 12 - 288); for (const v of b.attributes.position.array) pos.push(v); for (const v of b.index.array) idx.push(v + o); o += b.attributes.position.count; b.dispose(); }
        const m = new THREE.BufferGeometry(); m.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); m.setIndex(idx); cloudG.add(new THREE.Mesh(m, cloudM)); }
      scene.add(cloudG);
      // barsten en selectie
      const crackM = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 });
      const crackG = new THREE.BoxGeometry(1.003, 1.003, 1.003), crack = new THREE.Mesh(crackG, crackM); crack.visible = false; scene.add(crack);
      const setCrack = k => { const [u0, u1, v0, v1] = tileUV('crack' + k), uv = crackG.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, i % 2 ? u1 : u0, (i % 4) < 2 ? v1 : v0); uv.needsUpdate = true; };
      const hl = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1.004, 1.004, 1.004)), new THREE.LineBasicMaterial({ color: 0x000000, transparent: true, opacity: .55 }));
      hl.visible = false; scene.add(hl);

      /* ---------- items als 3D-object (vastgehouden, op de grond) ---------- */
      const FACE_SHADE = [.8, .8, 1, .5, .9, .7];
      function itemGeo(k, size) {
        const b = BID[k] !== undefined ? BLK[BID[k]] : null; let g, cube = false;
        if (b && (!b.shape || b.shape === 'slab' || b.shape === 'farm')) { cube = true; g = new THREE.BoxGeometry(size, size, size); const uv = g.attributes.uv, ft = [b.t[1], b.t[1], b.t[0], b.t[2], b.t[1], b.t[1]];
          for (let f = 0; f < 6; f++) { const [u0, u1, v0, v1] = tileUV(tileFor(ft[f], true)); for (let i = f * 4; i < f * 4 + 4; i++) uv.setXY(i, uv.getX(i) < .5 ? u0 : u1, uv.getY(i) < .5 ? v0 : v1); } }
        else { g = new THREE.PlaneGeometry(size * 1.5, size * 1.5); const [u0, u1, v0, v1] = tileUV(tileFor(b ? b.t[1] : k, true)), uv = g.attributes.uv; uv.setXY(0, u0, v1); uv.setXY(1, u1, v1); uv.setXY(2, u0, v0); uv.setXY(3, u1, v0); }
        g.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count * 3).fill(1), 3)); g.userData.cube = cube; return g; }
      function lightGeo(g, v) { const c = g.attributes.color; for (let i = 0; i < c.count; i++) { const s = g.userData.cube ? FACE_SHADE[Math.floor(i / 4)] : 1; c.setXYZ(i, v * s, v * s, v * s); } c.needsUpdate = true; }
      const drops = [];
      function spawnDrop(k, n, d, x, y, z, vx, vy, vz, delay) { if (!k || n <= 0) return; const g = itemGeo(k, .25), m = new THREE.Mesh(g, itemMat); scene.add(m);
        drops.push({ k, n, d, x, y, z, vx: vx ?? (Math.random() - .5) * 2.5, vy: vy ?? 3.2, vz: vz ?? (Math.random() - .5) * 2.5, age: 0, delay: delay ?? .45, m, lt: 9 }); }
      const removeDrop = dr => { scene.remove(dr.m); dr.m.geometry.dispose(); drops.splice(drops.indexOf(dr), 1); };
      function dropTick(dt) {
        for (const dr of drops.slice()) {
          dr.age += dt; dr.vy -= 20 * dt; if (dr.age > 300 || dr.y < -10) { removeDrop(dr); continue; }
          if (solidAt(dr.x, dr.y + .05, dr.z)) { dr.y += dt * 5; dr.vy = 0; }
          const nx = dr.x + dr.vx * dt; if (!solidAt(nx, dr.y + .1, dr.z)) dr.x = nx; else dr.vx *= -.3;
          const nz = dr.z + dr.vz * dt; if (!solidAt(dr.x, dr.y + .1, nz)) dr.z = nz; else dr.vz *= -.3;
          const ny = dr.y + dr.vy * dt; if (solidAt(dr.x, ny, dr.z)) { if (dr.vy < 0) { dr.y = Math.floor(ny) + 1; dr.vx *= .5; dr.vz *= .5; } dr.vy = 0; } else dr.y = ny;
          const fw = blockAt(dr.x, dr.y + .1, dr.z); if (fw > 0 && BLK[fw].liquid) { dr.vy = Math.max(dr.vy, 1); }
          if (!dead && started && dr.age > dr.delay) { const dx = P.x - dr.x, dy = P.y + .7 - dr.y, dz = P.z - dr.z, dist = Math.hypot(dx, dy, dz);
            if (dist < .7) { const left = add(dr.k, dr.n, dr.d); if (left <= 0) { removeDrop(dr); continue; } dr.n = left; }
            else if (dist < 1.8) { dr.x += dx / dist * dt * 8; dr.y += dy / dist * dt * 8; dr.z += dz / dist * dt * 8; dr.vy = 0; } }
          dr.m.position.set(dr.x, dr.y + .16 + Math.sin(dr.age * 2.6) * .05, dr.z); dr.m.rotation.y = dr.age * 1.6;
          dr.lt += dt; if (dr.lt > .4) { dr.lt = 0; lightGeo(dr.m.geometry, lightAt(dr.x, dr.y + .3, dr.z)); } } }

      /* ---------- gruis (deeltjes bij breken) ---------- */
      const parts = [], pmat = new THREE.MeshBasicMaterial({ map: tex, vertexColors: true, alphaTest: .5, side: THREE.DoubleSide });
      function burst(id, bx, by, bz, n, nrm, tileName) {
        const b = BLK[id]; const tname = tileName || (b && b.t ? tileFor(b.t[b.shape === 'cross' ? 0 : 1], false) : 'dirt'); const [u0, u1, v0, v1] = tileUV(tname);
        const bm = column(bx, bz).biome, tn = b && b.tint ? (b.leaf ? LEAF_L[bm] : GRASS_L[bm]) || ONE : ONE, lv = lightAt(bx + .5, by + .5, bz + .5);
        for (let i = 0; i < n && parts.length < 320; i++) {
          const s = .07 + Math.random() * .06, g = new THREE.PlaneGeometry(s, s), du = (u1 - u0) / 16, dv = (v1 - v0) / 16, ox = Math.random() * 12 | 0, oy = Math.random() * 12 | 0;
          const a0 = u0 + ox * du, a1 = a0 + 4 * du, b0 = v0 + oy * dv, b1 = b0 + 4 * dv, uv = g.attributes.uv; uv.setXY(0, a0, b1); uv.setXY(1, a1, b1); uv.setXY(2, a0, b0); uv.setXY(3, a1, b0);
          const c = new Float32Array(12); for (let j = 0; j < 4; j++) { c[j * 3] = lv * tn[0]; c[j * 3 + 1] = lv * tn[1]; c[j * 3 + 2] = lv * tn[2]; } g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3));
          let x, y, z, vx, vy, vz;
          if (nrm) { x = bx + .5 + nrm[0] * .52 + (nrm[0] ? 0 : Math.random() - .5); y = by + .5 + nrm[1] * .52 + (nrm[1] ? 0 : Math.random() - .5); z = bz + .5 + nrm[2] * .52 + (nrm[2] ? 0 : Math.random() - .5);
            vx = nrm[0] * 1.6 + (Math.random() - .5) * 1.4; vy = nrm[1] * 1.6 + Math.random() * 1.8; vz = nrm[2] * 1.6 + (Math.random() - .5) * 1.4; }
          else { x = bx + .15 + Math.random() * .7; y = by + .15 + Math.random() * .7; z = bz + .15 + Math.random() * .7; vx = (x - bx - .5) * 4; vy = 1.5 + Math.random() * 2.5; vz = (z - bz - .5) * 4; }
          const m = new THREE.Mesh(g, pmat); scene.add(m); parts.push({ m, x, y, z, vx, vy, vz, life: .45 + Math.random() * .55 }); } }
      function partTick(dt) { for (const p of parts.slice()) { p.life -= dt; if (p.life <= 0) { scene.remove(p.m); p.m.geometry.dispose(); parts.splice(parts.indexOf(p), 1); continue; }
          p.vy -= 16 * dt; const ny = p.y + p.vy * dt; if (solidAt(p.x, ny, p.z)) { p.vy = 0; p.vx *= .6; p.vz *= .6; } else p.y = ny; p.x += p.vx * dt; p.z += p.vz * dt;
          p.m.position.set(p.x, p.y, p.z); p.m.quaternion.copy(cam.quaternion); } }

      /* ---------- skins en avatars ---------- */
      const skinMatCache = {};
      const skinMats = i => { if (skinMatCache[i]) return skinMatCache[i]; const C = skinCanvases(i);
        const mk = c => { const t = new THREE.CanvasTexture(c); t.magFilter = t.minFilter = THREE.NearestFilter; t.colorSpace = THREE.SRGBColorSpace; return new THREE.MeshBasicMaterial({ map: t }); };
        return (skinMatCache[i] = { head: C.head.map(mk), body: C.body.map(mk), arm: C.arm.map(mk), leg: C.leg.map(mk) }); };
      const armTex = {};
      const armorMat = m => { if (!armTex[m]) { const c = document.createElement('canvas'); c.width = c.height = 8; const x = c.getContext('2d'), col = ACOL[m];
          for (let yy = 0; yy < 8; yy++) for (let xx = 0; xx < 8; xx++) { const s = (xx === 0 || yy === 0 || xx === 7 || yy === 7) ? .72 : .9 + ((xx * 7 + yy * 13) % 5) * .04; const [r, gg, b] = [1, 3, 5].map(o => parseInt(col.slice(o, o + 2), 16) * s | 0); x.fillStyle = `rgb(${r},${gg},${b})`; x.fillRect(xx, yy, 1, 1); }
          const t = new THREE.CanvasTexture(c); t.magFilter = t.minFilter = THREE.NearestFilter; t.colorSpace = THREE.SRGBColorSpace; armTex[m] = t; }
        return new THREE.MeshBasicMaterial({ map: armTex[m] }); };
      function buildAvatar(i, name, arm = '----') {
        const M = skinMats(i), cl = a => a.map(m => m.clone()), mats = [], g = new THREE.Group();
        const box = (w, h, d, ms) => { const c = cl(ms); mats.push(...c); return new THREE.Mesh(new THREE.BoxGeometry(w, h, d), c); };
        const limb = (ms, x, y) => { const piv = new THREE.Group(), m = box(.25, .75, .25, ms); m.position.y = -.375; piv.add(m); piv.position.set(x, y, 0); g.add(piv); return piv; };
        const legL = limb(M.leg, -.125, .75), legR = limb(M.leg, .125, .75), armL = limb(M.arm, -.375, 1.5), armR = limb(M.arm, .375, 1.5);
        const body = box(.5, .75, .25, M.body); body.position.y = 1.125; g.add(body);
        const head = new THREE.Group(), hm = box(.5, .5, .5, M.head); hm.position.y = .25; head.add(hm); head.position.y = 1.5; g.add(head);
        const AM = { l: 'leather', g: 'gold', i: 'iron', d: 'diamond' };
        const over = (code, parent, w, h, dd, y) => { if (!code || code === '-') return; const m = armorMat(AM[code]); mats.push(m); const me = new THREE.Mesh(new THREE.BoxGeometry(w, h, dd), m); me.position.y = y; parent.add(me); };
        over(arm[0], head, .58, .3, .58, .38);
        over(arm[1], body, .56, .8, .31, 0); over(arm[1], armL, .29, .4, .29, -.18); over(arm[1], armR, .29, .4, .29, -.18);
        over(arm[2], legL, .29, .5, .29, -.25); over(arm[2], legR, .29, .5, .29, -.25);
        over(arm[3], legL, .3, .26, .3, -.63); over(arm[3], legR, .3, .26, .3, -.63);
        let tag = null;
        if (name) { const c = document.createElement('canvas'); c.width = 256; c.height = 48; const x = c.getContext('2d'); x.font = '600 26px Inter,sans-serif'; const w = Math.min(250, x.measureText(name).width + 24); x.fillStyle = 'rgba(0,0,0,.45)'; x.fillRect(128 - w / 2, 4, w, 40); x.fillStyle = '#fff'; x.textAlign = 'center'; x.fillText(name, 128, 34);
          const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; tag = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthTest: false })); tag.scale.set(1.6, .3, 1); tag.position.y = 2.3; g.add(tag); }
        scene.add(g);
        return { g, head, armL, armR, legL, legR, phase: 0, light: v => mats.forEach(m => m.color.setScalar(Math.max(.08, v))),
          dispose() { scene.remove(g); g.traverse(o => { if (o.geometry) o.geometry.dispose(); }); mats.forEach(m => m.dispose()); if (tag) { tag.material.map.dispose(); tag.material.dispose(); } } }; }

      /* ---------- hand en vastgehouden item (eigen scène) ---------- */
      const hs = new THREE.Scene(), hc = new THREE.PerspectiveCamera(70, 1, .01, 10);
      const handG = new THREE.Group(); hs.add(handG);
      let arm = null, armMats = [];
      const buildArm = () => { if (arm) { handG.remove(arm); arm.geometry.dispose(); armMats.forEach(m => m.dispose()); }
        armMats = skinMats(skinIdx).arm.map(m => m.clone()); arm = new THREE.Mesh(new THREE.BoxGeometry(.2, .72, .2), armMats);
        arm.position.set(.6, -.62, -.78); arm.rotation.set(Math.PI / 2 - .35, 0, -.35); handG.add(arm); };
      buildArm();
      let heldMesh = null;
      function buildHeld() { if (heldMesh) { handG.remove(heldMesh); heldMesh.geometry.dispose(); heldMesh = null; } const s = inv[sel]; arm.visible = !s; if (!s) return;
        const g = itemGeo(s.k, .26); heldMesh = new THREE.Mesh(g, itemMat);
        if (g.userData.cube) { heldMesh.position.set(.56, -.5, -.95); heldMesh.rotation.set(.1, .7, 0); }
        else { g.scale(1.25, 1.25, 1.25); heldMesh.position.set(.56, -.42, -.9); heldMesh.rotation.set(0, -1.1, .15); }
        handG.add(heldMesh); }
      let swing = 0;

      /* ---------- speler ---------- */
      const findSpawn = () => { for (let r = 0; r < 600; r += 7) for (let a = 0; a < 6.28; a += .8) { const x = Math.round(Math.cos(a) * r), z = Math.round(Math.sin(a) * r), c = column(x, z); if (c.h <= SEA + 1 || ['mountain', 'ocean', 'frozen_ocean', 'swamp'].includes(c.biome)) continue;
          let tree = false; for (let i = -3; i <= 3 && !tree; i++) for (let j = -3; j <= 3; j++) if (treeAt(x + i, z + j)) { tree = true; break; } if (!tree) return [x + .5, c.h + 1.01, z + .5]; } return [.5, 70, .5]; };
      if (!spawn) spawn = findSpawn();
      const sp0 = save.pos || spawn;
      P = { x: sp0[0], y: sp0[1], z: sp0[2], vy: 0, yaw: Math.PI * .75, pitch: -.2, ground: false, fallTop: sp0[1], ready: false, inWater: false, air: 10, kx: 0, kz: 0, bob: 0 };
      const keys = {}; let sprinting = false, lastW = 0;
      const blockAt = (x, y, z) => get(Math.floor(x), Math.floor(y), Math.floor(z));
      const solidAt = (x, y, z) => { const v = blockAt(x, y, z); return v === -1 || (v > 0 && solid(v)); };
      const boxHits = (x, y, z, r, h) => { for (const dx of [-r, r]) for (const dz of [-r, r]) for (let dy = 0; dy <= h; dy += Math.min(.9, h)) if (solidAt(x + dx, y + Math.min(dy, h), z + dz)) return true; return solidAt(x - r, y + h, z - r) || solidAt(x + r, y + h, z + r); };
      const collides = (x, y, z) => boxHits(x, y, z, .3, 1.79);
      const dir = () => [-Math.sin(P.yaw) * Math.cos(P.pitch), Math.sin(P.pitch), -Math.cos(P.yaw) * Math.cos(P.pitch)];
      const ray = (maxD = 5) => { const ox = P.x, oy = P.y + 1.62, oz = P.z, [dx, dy, dz] = dir();
        let x = Math.floor(ox), y = Math.floor(oy), z = Math.floor(oz); const sx = Math.sign(dx), sy = Math.sign(dy), sz = Math.sign(dz), tdx = Math.abs(1 / dx), tdy = Math.abs(1 / dy), tdz = Math.abs(1 / dz);
        let tx = (sx > 0 ? x + 1 - ox : ox - x) * tdx, ty = (sy > 0 ? y + 1 - oy : oy - y) * tdy, tz = (sz > 0 ? z + 1 - oz : oz - z) * tdz, px = x, py = y, pz = z, t = 0;
        while (t < maxD) { const v = get(x, y, z); if (v > 0 && !BLK[v].liquid) return { x, y, z, px, py, pz, id: v, t }; px = x; py = y; pz = z; if (tx < ty && tx < tz) { x += sx; t = tx; tx += tdx; } else if (ty < tz) { y += sy; t = ty; ty += tdy; } else { z += sz; t = tz; tz += tdz; } }
        return null; };
      const damage = (n, why, from) => { if (dead || n <= 0) return;
        if (from) { const ap = armorPts(); if (ap) { n = Math.max(.5, Math.round(n * (1 - Math.min(20, ap) * .04) * 2) / 2); let broke = false; armor.forEach((s, i) => { if (s) { s.d = (s.d ?? DUR(s.k)) - 1; if (s.d <= 0) { armor[i] = null; broke = true; } } }); if (broke) { onArmorChange(); toast('Je armor is kapot'); } } }
        hp = Math.max(0, hp - n); drawBars(); sound('hurt'); const h = $('.hurt'); h.style.opacity = 1; setTimeout(() => h.style.opacity = 0, 250);
        if (from) { const dx = P.x - from[0], dz = P.z - from[1], l = Math.hypot(dx, dz) || 1; P.kx = dx / l * 7; P.kz = dz / l * 7; P.vy = Math.max(P.vy, 5); }
        if (hp <= 0) die(why); };
      const die = why => { dead = true; deadEl.hidden = false; deadEl.title = why || '';
        for (let i = 0; i < 36; i++) if (inv[i]) { spawnDrop(inv[i].k, inv[i].n, inv[i].d, P.x, P.y + 1, P.z, (Math.random() - .5) * 5, 4, (Math.random() - .5) * 5, 2); inv[i] = null; }
        for (let i = 0; i < 4; i++) if (armor[i]) { spawnDrop(armor[i].k, 1, armor[i].d, P.x, P.y + 1, P.z, (Math.random() - .5) * 5, 4, (Math.random() - .5) * 5, 2); armor[i] = null; } drawBars();
        drawHot(); if (document.pointerLockElement) document.exitPointerLock(); setLenis(); persist(); };
      on(deadEl.querySelector('.respawn'), 'click', e => { e.stopPropagation(); dead = false; deadEl.hidden = true; hp = 20; food = 20; drawBars(); P.x = spawn[0]; P.y = spawn[1]; P.z = spawn[2]; P.vy = 0; P.fallTop = P.y; lock(); });
      on(deadEl, 'mousedown', e => e.stopPropagation());

      /* ---------- mobs ---------- */
      const SK = mobSkins(THREE), mobs = [], arrows = [];
      const MOB = {
        pig: { hp: 10, w: .45, h: .9, sp: 1.2, passive: 1, drops: () => [['raw_pork', 1 + (Math.random() * 3 | 0)]] },
        cow: { hp: 10, w: .45, h: 1.4, sp: 1.1, passive: 1, drops: () => [['raw_beef', 1 + (Math.random() * 3 | 0)], ['leather', Math.random() * 3 | 0]] },
        sheep: { hp: 8, w: .45, h: 1.3, sp: 1.1, passive: 1, drops: () => [['wool', 1]] },
        chicken: { hp: 4, w: .25, h: .7, sp: 1.3, passive: 1, drops: () => [['raw_chicken', 1], ['feather', Math.random() * 3 | 0]] },
        zombie: { hp: 20, w: .3, h: 1.95, sp: 2.4, hostile: 1, burns: 1, drops: () => [['rotten_flesh', Math.random() * 3 | 0], ['iron_ingot', Math.random() < .025 ? 1 : 0]] },
        skeleton: { hp: 20, w: .3, h: 1.95, sp: 2.2, hostile: 1, burns: 1, drops: () => [['bone', Math.random() * 3 | 0]] },
        creeper: { hp: 20, w: .3, h: 1.7, sp: 2.1, hostile: 1, drops: () => [['gunpowder', Math.random() * 3 | 0]] }
      };
      const part = (w, h, d, mats, x, y, z, pivotTop) => { const g = new THREE.Group(), m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mats); if (pivotTop) m.position.y = -h / 2; g.add(m); g.position.set(x, y, z); return g; };
      const mm = t => new THREE.MeshBasicMaterial({ map: t });
      function buildMob(type) {
        const s = SK[type], g = new THREE.Group(), body = mm(s.body), head = [mm(s.head), mm(s.head), mm(s.head), mm(s.head), mm(s.head), mm(s.face)], leg = mm(s.leg), legs = [], arms = [];
        const mats = [body, leg, ...head]; let headG;
        if (type === 'zombie' || type === 'skeleton') { const thin = type === 'skeleton' ? .14 : .25, am = mm(s.arm);
          legs.push(part(thin, .75, thin, leg, .125, .75, 0, 1), part(thin, .75, thin, leg, -.125, .75, 0, 1));
          g.add(part(.5, .75, .25, body, 0, 1.125, 0)); headG = part(.5, .5, .5, head, 0, 1.75, 0);
          arms.push(part(thin, .75, thin, am, .375, 1.45, 0, 1), part(thin, .75, thin, am, -.375, 1.45, 0, 1)); arms.forEach(a => { a.rotation.x = type === 'zombie' ? -Math.PI / 2 : -.3; g.add(a); }); mats.push(am); }
        else if (type === 'creeper') { for (const [x, z] of [[.125, .2], [-.125, .2], [.125, -.2], [-.125, -.2]]) legs.push(part(.25, .4, .25, leg, x, .4, z, 1));
          g.add(part(.5, .75, .25, body, 0, .775, 0)); headG = part(.5, .5, .5, head, 0, 1.4, 0); }
        else { const dims = { pig: [.9, .6, 1.1, .65, .55, .4, .25], cow: [.9, .8, 1.2, .95, .6, .7, .3], sheep: [.9, .75, 1.1, .85, .45, .6, .25], chicken: [.35, .35, .45, .45, .3, .3, .08] }[type];
          const [bw, bh, bd, by, hsz, lh, lw] = dims; g.add(part(bw, bh, bd, body, 0, by, 0));
          for (const [x, z] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) { if (type === 'chicken' && z === -1) continue; legs.push(part(lw, lh, lw, leg, x * (bw / 2 - lw / 2), lh, z * (bd / 2 - lw), 1)); }
          headG = part(hsz, hsz, hsz * (type === 'chicken' ? .7 : 1), head, 0, by + bh * .35, -bd / 2 - hsz * .35); }
        legs.forEach(l => g.add(l)); g.add(headG); scene.add(g);
        return { g, legs, arms, head: headG, mats };
      }
      const mobCollides = (m, x, y, z) => boxHits(x, y, z, MOB[m.type].w, MOB[m.type].h - .01);
      function spawnMob(type, x, y, z) { const d = buildMob(type); const m = { type, x, y, z, vy: 0, yaw: Math.random() * 6.28, hp: MOB[type].hp, t: 0, wander: 0, tx: x, tz: z, hurt: 0, kx: 0, kz: 0, cd: 0, fuse: 0, flee: 0, dying: 0, ground: false, ...d }; mobs.push(m); return m; }
      const removeMob = m => { scene.remove(m.g); m.g.traverse(o => { if (o.geometry) o.geometry.dispose(); }); mobs.splice(mobs.indexOf(m), 1); };
      const surfaceY = (x, z) => { for (let y = H - 2; y > 1; y--) { const v = get(x, y, z); if (v === -1) return null; if (v > 0 && solid(v)) return { y: y + 1, id: v }; if (v > 0 && BLK[v].liquid) return null; } return null; };
      function trySpawn(night) {
        const animals = mobs.filter(m => MOB[m.type].passive).length, hostiles = mobs.filter(m => MOB[m.type].hostile).length;
        const a = Math.random() * 6.28, r = 22 + Math.random() * 24, x = Math.floor(P.x + Math.cos(a) * r), z = Math.floor(P.z + Math.sin(a) * r);
        if (animals < 10 && Math.random() < .5) { const s = surfaceY(x, z); if (s && s.id === BID.grass && get(x, s.y, z) === 0) { const types = ['pig', 'cow', 'sheep', 'chicken'], t = types[Math.random() * 4 | 0]; for (let i = 0; i < 1 + (Math.random() * 3 | 0); i++) spawnMob(t, x + .5 + i * .7, s.y + .01, z + .5); } return; }
        if (hostiles < 8) { const types = ['zombie', 'zombie', 'skeleton', 'creeper'], t = types[Math.random() * 4 | 0];
          if (night) { const s = surfaceY(x, z); if (s && get(x, s.y, z) === 0 && get(x, s.y + 1, z) === 0) spawnMob(t, x + .5, s.y + .01, z + .5); }
          else { for (let tries = 0; tries < 6; tries++) { const y = 4 + (Math.random() * (P.y + 10) | 0); if (get(x, y - 1, z) > 0 && solid(get(x, y - 1, z)) && get(x, y, z) === 0 && get(x, y + 1, z) === 0 && skyL(x, y, z) === 0) { spawnMob(t, x + .5, y + .01, z + .5); break; } } } } }
      function explode(cx, cy, cz) { sound('boom'); const R = 3;
        for (let x = -R; x <= R; x++) for (let y = -R; y <= R; y++) for (let z = -R; z <= R; z++) { if (x * x + y * y + z * z > R * R + .5) continue; const bx = Math.floor(cx) + x, by = Math.floor(cy) + y, bz = Math.floor(cz) + z, v = get(bx, by, bz);
          if (v > 0 && BLK[v].h !== Infinity && !BLK[v].liquid) { setBlock(bx, by, bz, 0); if (Math.random() < .3) dropBlock(v, bx, by, bz); } }
        burst(0, Math.floor(cx), Math.floor(cy), Math.floor(cz), 30, null, 'wool');
        const d = Math.hypot(P.x - cx, P.y + 1 - cy, P.z - cz); if (d < 7) damage(Math.round((1 - d / 7) * 14), 'Opgeblazen door een creeper', [cx, cz]);
        for (const m of mobs.slice()) { const dm = Math.hypot(m.x - cx, m.y - cy, m.z - cz); if (dm < 6) hitMob(m, Math.round((1 - dm / 6) * 14), cx, cz); } }
      function hitMob(m, dmg, fx, fz) { if (m.dying) return; m.hp -= dmg; m.hurt = .3; m.flee = 4; const dx = m.x - fx, dz = m.z - fz, l = Math.hypot(dx, dz) || 1; m.kx = dx / l * 6; m.kz = dz / l * 6; m.vy = 5; sound('hit');
        if (m.hp <= 0) { m.dying = .8; for (const [k, n] of MOB[m.type].drops()) if (n > 0) spawnDrop(k, n, undefined, m.x, m.y + .5, m.z); } }
      function mobTick(m, dt, light) {
        const def = MOB[m.type];
        if (m.dying) { m.dying -= dt; m.g.rotation.z = Math.min(Math.PI / 2, m.g.rotation.z + dt * 4); if (m.dying <= 0) { burst(0, Math.floor(m.x), Math.floor(m.y), Math.floor(m.z), 10, null, 'wool'); removeMob(m); } return; }
        const dxp = P.x - m.x, dzp = P.z - m.z, distP = Math.hypot(dxp, dzp, P.y - m.y);
        let mx = 0, mz = 0, speed = def.sp; const chase = def.hostile && !dead && distP < 22;
        m.cd = Math.max(0, m.cd - dt); m.flee = Math.max(0, m.flee - dt);
        if (chase) { m.yaw = Math.atan2(-dxp, -dzp);
          if (m.type === 'skeleton') { const want = distP < 6 ? -1 : distP > 12 ? 1 : 0; mx = -Math.sin(m.yaw) * want; mz = -Math.cos(m.yaw) * want;
            if (m.cd <= 0 && distP < 16) { m.cd = 2.2; const ax = m.x, ay = m.y + 1.5, az = m.z, tx = P.x - ax, ty = P.y + 1.2 - ay, tz = P.z - az, l = Math.hypot(tx, ty, tz), s = 20; const am = new THREE.Mesh(new THREE.BoxGeometry(.05, .05, .5), new THREE.MeshBasicMaterial({ color: 0x8B6440 })); scene.add(am); arrows.push({ x: ax, y: ay, z: az, vx: tx / l * s, vy: ty / l * s + l * .5 / s * 9, vz: tz / l * s, life: 3, mesh: am }); } }
          else if (m.type === 'creeper') { if (distP < 2.8) { m.fuse += dt; speed = 0; if (m.fuse > 1.5) { explode(m.x, m.y + .8, m.z); m.dying = .01; m.g.visible = false; return; } } else { m.fuse = Math.max(0, m.fuse - dt); mx = -Math.sin(m.yaw); mz = -Math.cos(m.yaw); } }
          else { mx = -Math.sin(m.yaw); mz = -Math.cos(m.yaw); if (distP < 1.4 && m.cd <= 0) { m.cd = 1; damage(3, 'Gedood door een zombie', [m.x, m.z]); } } }
        else if (m.flee > 0 && def.passive) { m.yaw = Math.atan2(dxp, dzp); mx = -Math.sin(m.yaw); mz = -Math.cos(m.yaw); speed *= 1.8; }
        else { m.wander -= dt; if (m.wander <= 0) { m.wander = 2 + Math.random() * 5; if (Math.random() < .6) { m.tx = m.x + (Math.random() - .5) * 12; m.tz = m.z + (Math.random() - .5) * 12; } else { m.tx = m.x; m.tz = m.z; } }
          const tx = m.tx - m.x, tz = m.tz - m.z; if (Math.hypot(tx, tz) > .5) { m.yaw = Math.atan2(-tx, -tz); mx = -Math.sin(m.yaw); mz = -Math.cos(m.yaw); speed *= .6; } }
        if (def.burns && light > .75 && skyL(Math.floor(m.x), Math.floor(m.y + 1), Math.floor(m.z)) === 15) { m.burn = (m.burn || 0) + dt; if (m.burn > 1) { m.burn = 0; hitMob(m, 2, m.x, m.z); m.flee = 0; } }
        const nx = m.x + (mx * speed + m.kx) * dt, nz = m.z + (mz * speed + m.kz) * dt; m.kx *= .85; m.kz *= .85;
        let blocked = false;
        if (!mobCollides(m, nx, m.y, m.z)) m.x = nx; else blocked = true;
        if (!mobCollides(m, m.x, m.y, nz)) m.z = nz; else blocked = true;
        m.vy -= 28 * dt; const ny = m.y + m.vy * dt;
        if (!mobCollides(m, m.x, ny, m.z)) { m.y = ny; m.ground = false; } else { if (m.vy < 0) { m.ground = true; m.y = Math.floor(ny) + 1.0001; while (mobCollides(m, m.x, m.y, m.z) && m.y < H) m.y += .1; } m.vy = 0; }
        if (blocked && m.ground && (mx || mz)) m.vy = 8.2;
        const inW = blockAt(m.x, m.y + .4, m.z); if (inW > 0 && BLK[inW].liquid) { m.vy = Math.max(m.vy, 1.5); }
        if (m.y < -10) { removeMob(m); return; }
        m.g.position.set(m.x, m.y, m.z); m.g.rotation.y = m.yaw; m.t += dt * (mx || mz ? speed * 3 : 0);
        m.legs.forEach((l, i) => l.rotation.x = Math.sin(m.t + (i % 2 ? Math.PI : 0) + (i > 1 ? Math.PI : 0)) * .7 * ((mx || mz) ? 1 : 0));
        if (m.type === 'skeleton') m.arms.forEach(a => a.rotation.x = chase ? -Math.PI / 2 : -.3);
        const swell = m.type === 'creeper' && m.fuse > 0 ? 1 + Math.sin(m.fuse * 20) * .04 + m.fuse * .08 : 1; m.g.scale.setScalar(swell);
        const lv = lightAt(m.x, m.y + 1, m.z), flash = m.hurt > 0 || (m.type === 'creeper' && m.fuse > 0 && Math.sin(m.fuse * 18) > 0);
        m.hurt = Math.max(0, m.hurt - dt);
        m.mats.forEach(mt => { if (flash) mt.color.setRGB(m.hurt > 0 ? 1 : 1.6, m.hurt > 0 ? .4 : 1.6, m.hurt > 0 ? .4 : 1.6); else mt.color.setScalar(Math.max(.08, lv)); if (m.burn > 0 && def.burns && light > .75) mt.color.setRGB(1, .7, .4); });
        if (Math.hypot(m.x - P.x, m.z - P.z) > 90) removeMob(m);
      }
      const rayMob = () => { const ox = P.x, oy = P.y + 1.62, oz = P.z, [dx, dy, dz] = dir(); let best = null;
        for (const m of mobs) { if (m.dying) continue; const w = MOB[m.type].w + .1, h = MOB[m.type].h; const mn = [m.x - w, m.y, m.z - w], mx = [m.x + w, m.y + h, m.z + w]; let t0 = 0, t1 = 3.6;
          for (const [o, d, a, b] of [[ox, dx, mn[0], mx[0]], [oy, dy, mn[1], mx[1]], [oz, dz, mn[2], mx[2]]]) { if (Math.abs(d) < 1e-6) { if (o < a || o > b) { t0 = 9; break; } continue; } let ta = (a - o) / d, tb = (b - o) / d; if (ta > tb) [ta, tb] = [tb, ta]; t0 = Math.max(t0, ta); t1 = Math.min(t1, tb); }
          if (t0 <= t1 && (!best || t0 < best.t)) best = { m, t: t0 }; }
        return best; };

      /* ---------- mijnen, plaatsen, gebruiken ---------- */
      let mining = null, mouseL = false, attackCD = 0, noMine = false, breakCD = 0;
      const held = () => inv[sel];
      const breakTime = id => { const b = BLK[id], t = held() && TOOL[held().k]; if (b.h === Infinity) return Infinity; if (b.h === 0) return .05;
        let sp = 1, ok = !b.need; if (t && t.type === b.tool) { sp = t.speed; ok = !b.need || t.tier >= b.need; } else if (b.leaf && t && t.type === 'sword') sp = 3;
        return Math.max(.05, b.h * (ok ? 1.5 : 5) / sp); };
      const useTool = () => { const s = held(); if (s && TOOL[s.k]) { s.d--; if (s.d <= 0) { inv[sel] = null; sound('hurt'); burst(0, Math.floor(P.x), Math.floor(P.y + 1), Math.floor(P.z), 8, null, s.k); } drawHot(); } };
      const finishBreak = h => { const b = BLK[h.id], t = held() && TOOL[held().k];
        const ok = !b.need || (t && t.type === b.tool && t.tier >= b.need);
        setBlock(h.x, h.y, h.z, 0); sound('break'); burst(h.id, h.x, h.y, h.z, 24);
        if (h.id === BID.bed || h.id === BID.bed_head) { const other = h.id === BID.bed ? BID.bed_head : BID.bed; for (const [a, c] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (get(h.x + a, h.y, h.z + c) === other) { setBlock(h.x + a, h.y, h.z + c, 0); burst(other, h.x + a, h.y, h.z + c, 12); break; } }
        if (ok) { dropBlock(h.id, h.x, h.y, h.z); if (b.leaf) { const r = Math.random(); if (r < .06) spawnDrop('sapling', 1, undefined, h.x + .5, h.y + .4, h.z + .5); else if (r < .1 && h.id === BID.leaves) spawnDrop('apple', 1, undefined, h.x + .5, h.y + .4, h.z + .5); } }
        const pk = h.x + ',' + h.y + ',' + h.z;
        if (b.k === 'furnace' && furnaces[pk]) { const f = furnaces[pk]; for (const s of [f.in, f.fuel, f.out]) if (s) spawnDrop(s.k, s.n, undefined, h.x + .5, h.y + .4, h.z + .5); delete furnaces[pk]; }
        if (b.k === 'chest' && chests[pk]) { for (const s of chests[pk]) if (s) spawnDrop(s.k, s.n, s.d, h.x + .5, h.y + .4, h.z + .5); delete chests[pk]; }
        if (t && b.h > 0) useTool();
        food = Math.max(0, food - .1); };
      const PLANT_ON = [BID.grass, BID.dirt, BID.snow_grass];
      const use = () => { const h = ray(), s = held(); swing = 1;
        if (h && BLK[h.id].use && !keys.ShiftLeft) { const u = BLK[h.id].use, pk = h.x + ',' + h.y + ',' + h.z;
          if (u === 'table') return openUI('table'); if (u === 'furnace') return openUI('furnace', pk); if (u === 'chest') return openUI('chest', pk);
          if (u === 'bed') { const sunY = Math.sin(dayT() * Math.PI * 2); spawn = [h.x + .5, h.y + 1.01, h.z + .5]; if (sunY > -.05) { toast('Je kunt alleen \'s nachts slapen'); return; }
            if (mobs.some(m => MOB[m.type].hostile && Math.hypot(m.x - P.x, m.z - P.z) < 8)) { toast('Er zijn monsters in de buurt'); return; }
            const dim = $('.dim'); dim.style.opacity = 1;
            setTimeout(() => { const now = Date.now() / 1000; timeOffset = Math.ceil((now + timeOffset) / DAY) * DAY - now + 5; if (net) net.time(timeOffset); dim.style.opacity = 0; persist(); }, 1400); return; } }
        if (s && ARMOR[s.k]) { const sl = ARMOR[s.k].slot, old = armor[sl]; armor[sl] = s; inv[sel] = old || null; onArmorChange(); sound('pop'); drawHot(); return; }
        if (s && FOOD[s.k]) { if (food >= 20) return; food = Math.min(20, food + FOOD[s.k]); s.n--; if (!s.n) inv[sel] = null; sound('eat'); drawHot(); drawBars(); return; }
        if (h && s && TOOL[s.k] && TOOL[s.k].type === 'hoe' && (h.id === BID.grass || h.id === BID.dirt) && get(h.x, h.y + 1, h.z) === 0) { setBlock(h.x, h.y, h.z, BID.farmland); useTool(); sound('step'); burst(BID.dirt, h.x, h.y, h.z, 8, [0, 1, 0]); return; }
        if (!h || !s) return;
        const k = placeAs(s.k); if (!isBlockItem(k) && k !== 'wheat0') return;
        let bx = h.px, by = h.py, bz = h.pz; if (BLK[h.id].shape === 'cross' && h.id !== BID.sugar_cane) { bx = h.x; by = h.y; bz = h.z; }
        const cur = get(bx, by, bz); if (cur > 0 && !BLK[cur].liquid && BLK[cur].shape !== 'cross') return;
        const id = BID[k], below = get(bx, by - 1, bz), B = BLK[id];
        if (k === 'wheat0' && below !== BID.farmland) return;
        if (B.shape === 'cross' && k !== 'wheat0') {
          if (k === 'sugar_cane') { const wet = [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, c]) => { const v = get(bx + a, by - 1, bz + c); return v === BID.water; }); if (!(below === BID.sugar_cane || ([BID.grass, BID.dirt, BID.sand, BID.red_sand].includes(below) && wet))) return; }
          else if (k === 'dead_bush') { if (![BID.sand, BID.red_sand, BID.dirt].includes(below)) return; }
          else if (!PLANT_ON.includes(below)) return; }
        if (k === 'cactus' && !(below === BID.sand || below === BID.red_sand || below === BID.cactus)) return;
        if (B.shape === 'torch' && !(below > 0 && solid(below))) return;
        const inside = Math.floor(P.x - .3) <= bx && bx <= Math.floor(P.x + .3) && Math.floor(P.z - .3) <= bz && bz <= Math.floor(P.z + .3) && Math.floor(P.y) <= by && by <= Math.floor(P.y + 1.79);
        if (inside && solid(id)) return;
        if (mobs.some(m => solid(id) && Math.abs(m.x - bx - .5) < .5 + MOB[m.type].w && Math.abs(m.z - bz - .5) < .5 + MOB[m.type].w && m.y < by + 1 && m.y + MOB[m.type].h > by)) return;
        if (k === 'bed') { const [dx, , dz] = dir(); let fx = 0, fz = 0; if (Math.abs(dx) > Math.abs(dz)) fx = Math.sign(dx); else fz = Math.sign(dz);
          const hx = bx + fx, hz = bz + fz, hv = get(hx, by, hz), hb = get(hx, by - 1, hz); if (!(hv === 0 || (hv > 0 && BLK[hv].shape === 'cross')) || !(hb > 0 && solid(hb)) || !(below > 0 && solid(below))) return;
          setBlock(bx, by, bz, BID.bed); setBlock(hx, by, hz, BID.bed_head); sound('step'); s.n--; if (!s.n) inv[sel] = null; drawHot(); return; }
        setBlock(bx, by, bz, id); sound('step'); s.n--; if (!s.n) inv[sel] = null; drawHot(); };

      /* ---------- inventory-schermen (zonder tekst, zoals het origineel) ---------- */
      let cursor = null, craftN = 2, craftGrid = Array(9).fill(null), uiKey = null;
      const drawCursor = () => { curEl.hidden = !cursor; curEl.innerHTML = cursor ? `<img src="${icon(cursor.k)}" alt="">${cursor.n > 1 ? `<b>${cursor.n}</b>` : ''}` : ''; };
      function openUI(kind, key) {
        uiOpen = kind; craftN = kind === 'table' ? 3 : 2; uiKey = key || null; craftGrid = Array(9).fill(null);
        if (kind === 'furnace' && !furnaces[uiKey]) furnaces[uiKey] = { in: null, fuel: null, out: null, burn: 0, burnMax: 0, prog: 0 };
        if (kind === 'chest' && !chests[uiKey]) chests[uiKey] = Array(27).fill(null);
        if (document.pointerLockElement) document.exitPointerLock();
        uiEl.hidden = false; drawUI(); setLenis(); mouseL = false; mining = null; }
      function closeUI() { for (const s of craftGrid) if (s) add(s.k, s.n, s.d); craftGrid = Array(9).fill(null);
        if (cursor) { add(cursor.k, cursor.n, cursor.d); cursor = null; drawCursor(); }
        uiOpen = null; uiEl.hidden = true; tipEl.hidden = true; persist(); lock(); setLenis(); }
      const craftOut = () => { if (uiOpen !== 'inv' && uiOpen !== 'table') return null; const n = craftN, g = []; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const s = craftGrid[y * 3 + x]; g.push(s ? s.k : null); } return craft(g, n); };
      function drawUI() {
        const invG = `<div class="grid g9">${inv.slice(9).map((s, i) => slotHTML(s, 'i' + (i + 9))).join('')}</div><div class="grid g9 hb">${inv.slice(0, 9).map((s, i) => slotHTML(s, 'i' + i)).join('')}</div>`;
        let top;
        if (uiOpen === 'furnace') { const f = furnaces[uiKey];
          top = `<div class="row"><div class="fcol">${slotHTML(f.in, 'fin')}<i class="flame" style="--p:${f.burnMax ? Math.max(0, f.burn) / f.burnMax * 100 : 0}%"></i>${slotHTML(f.fuel, 'ffuel')}</div><i class="arrow" style="--p:${f.prog / SMELT_T * 100}%"></i>${slotHTML(f.out, 'fout', 'big')}</div>`; }
        else if (uiOpen === 'chest') top = `<div class="grid g9">${chests[uiKey].map((s, i) => slotHTML(s, 'k' + i)).join('')}</div>`;
        else { const out = craftOut(), n = craftN, grid = `<div class="grid g${n}">${Array.from({ length: n * n }, (_, i) => slotHTML(craftGrid[Math.floor(i / n) * 3 + i % n], 'c' + (Math.floor(i / n) * 3 + i % n))).join('')}</div>`, res = slotHTML(out ? { k: out[0], n: out[1], d: TOOL[out[0]] && TOOL[out[0]].dur } : null, 'r', 'big');
          top = uiOpen === 'inv' ? `<div class="row"><div class="grid g1">${armor.map((s, i) => s ? slotHTML(s, 'a' + i) : `<div class="slot ghost" data-s="a${i}" style="--gi:url('${icon(['iron_helmet', 'iron_chestplate', 'iron_leggings', 'iron_boots'][i])}')"></div>`).join('')}</div><canvas class="pv" width="16" height="32"></canvas>${grid}<i class="arrow"></i>${res}</div>` : `<div class="row">${grid}<i class="arrow"></i>${res}</div>`; }
        uiEl.innerHTML = `<div class="panel">${top}<div class="sp"></div>${invG}</div>`;
        drawSkin(uiEl.querySelector('.pv'), skinIdx, armorStr()); }
      const slotRef = id => { if (id[0] === 'i') return [inv, +id.slice(1)]; if (id[0] === 'a') return [armor, +id.slice(1)]; if (id[0] === 'c') return [craftGrid, +id.slice(1)]; if (id[0] === 'k') return [chests[uiKey], +id.slice(1)]; return [furnaces[uiKey], { fin: 'in', ffuel: 'fuel', fout: 'out' }[id]]; };
      const slotItem = id => { if (id === 'r') { const o = craftOut(); return o ? { k: o[0] } : null; } const [a, i] = slotRef(id); return a ? a[i] : null; };
      on(uiEl, 'mousedown', e => { const el = e.target.closest('.slot'); e.preventDefault(); e.stopPropagation(); if (!el) { if (!e.target.closest('.panel')) closeUI(); return; } const id = el.dataset.s, right = e.button === 2;
        if (id === 'r') { const out = craftOut(); if (!out) return;
          const take = () => { for (let i = 0; i < 9; i++) if (craftGrid[i]) { craftGrid[i].n--; if (!craftGrid[i].n) craftGrid[i] = null; } };
          if (e.shiftKey) { let guard = 0; while (craftOut() && guard++ < 64) { const o = craftOut(); if (add(o[0], o[1]) > 0) break; take(); } }
          else { if (cursor && (cursor.k !== out[0] || cursor.n + out[1] > maxStack(out[0]))) return; take(); cursor = cursor ? { k: cursor.k, n: cursor.n + out[1] } : { k: out[0], n: out[1], d: TOOL[out[0]] ? TOOL[out[0]].dur : undefined }; sound('pop'); }
          drawUI(); drawCursor(); drawHot(); return; }
        const [arr, i] = slotRef(id); const s = arr[i];
        if (id[0] === 'a' && cursor && !(ARMOR[cursor.k] && ARMOR[cursor.k].slot === i)) return;
        if (e.shiftKey && s && !cursor) {
          if (id[0] === 'i' && uiOpen === 'inv' && ARMOR[s.k] && !armor[ARMOR[s.k].slot]) { armor[ARMOR[s.k].slot] = s; arr[i] = null; onArmorChange(); }
          else if (id[0] === 'i') { if (uiOpen === 'chest') { const c = chests[uiKey]; const j = c.findIndex(x => !x || (x.k === s.k && x.n + s.n <= maxStack(s.k))); if (j >= 0) { if (c[j]) c[j].n += s.n; else c[j] = s; arr[i] = null; } }
            else if (uiOpen === 'furnace') { const f = furnaces[uiKey]; const slot = SMELT[s.k] ? 'in' : FUEL[s.k] ? 'fuel' : null; if (slot && (!f[slot] || f[slot].k === s.k)) { if (f[slot]) f[slot].n += s.n; else f[slot] = s; arr[i] = null; } }
            else { const from = +id.slice(1), lo = from < 9 ? 9 : 0, hi = from < 9 ? 36 : 9; for (let j = lo; j < hi; j++) if (!inv[j]) { inv[j] = s; arr[i] = null; break; } } }
          else { const left = add(s.k, s.n, s.d); if (left > 0) s.n = left; else arr[i] = null; if (id[0] === 'a') onArmorChange(); }
          drawUI(); drawHot(); return; }
        if (id === 'fout' && cursor) return;
        if (!right) {
          if (!cursor) { arr[i] = null; cursor = s; }
          else if (!s) { arr[i] = cursor; cursor = null; }
          else if (s.k === cursor.k && maxStack(s.k) > 1) { const m = Math.min(cursor.n, maxStack(s.k) - s.n); s.n += m; cursor.n -= m; if (!cursor.n) cursor = null; }
          else { arr[i] = cursor; cursor = s; } }
        else { if (!cursor && s) { const half = Math.ceil(s.n / 2); cursor = { k: s.k, n: half, d: s.d }; s.n -= half; if (!s.n) arr[i] = null; }
          else if (cursor && (!s || (s.k === cursor.k && s.n < maxStack(s.k)))) { if (!s) arr[i] = { k: cursor.k, n: 1, d: cursor.d }; else s.n++; cursor.n--; if (!cursor.n) cursor = null; } }
        if (id[0] === 'a') onArmorChange();
        drawUI(); drawCursor(); drawHot(); });
      on(uiEl, 'contextmenu', e => e.preventDefault());
      on(root, 'mousemove', e => { const r = root.getBoundingClientRect(), k = r.width / root.offsetWidth || 1, mx = (e.clientX - r.left) / k, my = (e.clientY - r.top) / k;
        if (cursor) { curEl.style.left = mx - 22 + 'px'; curEl.style.top = my - 22 + 'px'; }
        const el = uiOpen && !cursor && e.target.closest && e.target.closest('.ui .slot'), it = el ? slotItem(el.dataset.s) : null;
        if (it) { tipEl.hidden = false; tipEl.textContent = nameOf(it.k); tipEl.style.left = mx + 16 + 'px'; tipEl.style.top = my - 30 + 'px'; } else tipEl.hidden = true; });

      /* ---------- invoer ---------- */
      on(menuEl.querySelector('.go'), 'click', e => { e.stopPropagation(); applyName(); const first = !started; started = true; menuEl.hidden = true; persist(); lock(); if (net) net.send(); setLenis(); if (first) sound('pop'); });
      onSkinChange = () => { buildArm(); heldChanged = true; if (net && started) net.send(); };
      on($('.nm'), 'input', () => { applyName(); persist(); if (net && started) net.send(); });
      on(root, 'contextmenu', e => { if (started) e.preventDefault(); });
      let dragging = false, dragMoved = 0, lastX = 0, lastY = 0, lockAt = 0;
      const attackOrMine = () => { const mh = rayMob(), bh = ray(); swing = 1;
        if (mh && (!bh || mh.t < bh.t) && attackCD <= 0) { const t = held() && TOOL[held().k]; hitMob(mh.m, t ? t.dmg : 1, P.x, P.z); attackCD = .45; if (t) useTool(); noMine = true; } };
      on(root, 'mousedown', e => { if (!started || dead || uiOpen || menuOpen()) return; if (e.target.closest('.over,.ui')) return;
        if (!locked && lockOk) { lock(); return; }
        if (!locked) { root.focus({ preventScroll: true }); dragging = true; dragMoved = 0; lastX = e.clientX; lastY = e.clientY; }
        if (e.button === 0) { mouseL = true; noMine = false; attackOrMine(); } else if (e.button === 2) use(); });
      on(window, 'mouseup', e => { if (e.button === 0) { mouseL = false; mining = null; noMine = false; } dragging = false; });
      on(window, 'mousemove', e => {
        if (locked) { if (performance.now() - lockAt < 150 || Math.abs(e.movementX) > 150 || Math.abs(e.movementY) > 150) return; P.yaw -= e.movementX * .0024; P.pitch -= e.movementY * .0024; }
        else if (dragging) { const dx = Math.max(-60, Math.min(60, e.clientX - lastX)), dy = Math.max(-60, Math.min(60, e.clientY - lastY)); dragMoved += Math.abs(dx) + Math.abs(dy); if (dragMoved > 6) { mouseL = false; mining = null; } P.yaw -= dx * .006; P.pitch -= dy * .006; lastX = e.clientX; lastY = e.clientY; }
        P.pitch = Math.max(-1.55, Math.min(1.55, P.pitch)); });
      on(document, 'pointerlockchange', () => { locked = document.pointerLockElement === canvas; lockAt = performance.now(); if (locked) { lockOk = true; menuEl.hidden = true; }
        if (!locked) { mouseL = false; mining = null; for (const k in keys) keys[k] = false; sprinting = false; if (started && !uiOpen && !dead) showMenu(); }
        setLenis(); });
      on(document, 'pointerlockerror', () => { lockOk = false; root.focus({ preventScroll: true }); setLenis(); });
      on(root, 'wheel', e => { if (!playing()) return; e.preventDefault(); sel = (sel + (e.deltaY > 0 ? 1 : 8)) % 9; drawHot(); showName(); }, { passive: false });
      on(root, 'blur', () => { for (const k in keys) keys[k] = false; mouseL = false; setTimeout(setLenis, 0); });
      on(window, 'keydown', e => {
        if (!capture()) return;
        if (e.code === 'Escape') { if (uiOpen) { closeUI(); e.preventDefault(); } else if (!locked) { root.blur(); showMenu(); } setLenis(); return; }
        if (e.code === 'KeyE') { if (uiOpen) closeUI(); else if (!dead) openUI('inv'); e.preventDefault(); return; }
        if (uiOpen) return;
        if (e.code === 'F3') { $('.info').classList.toggle('on'); e.preventDefault(); return; }
        if (/^Digit[1-9]$/.test(e.code)) { sel = +e.code.slice(5) - 1; drawHot(); showName(); }
        if (e.code === 'KeyQ' && inv[sel]) { const s = inv[sel], [dx, dy, dz] = dir(); spawnDrop(s.k, 1, s.d, P.x + dx * .4, P.y + 1.35, P.z + dz * .4, dx * 5, dy * 5 + 2, dz * 5, 1.5); s.n--; if (!s.n) inv[sel] = null; drawHot(); swing = 1; }
        if (e.code === 'KeyW' && !e.repeat) { const now = performance.now(); if (now - lastW < 280) sprinting = true; lastW = now; }
        if (e.code === 'ControlLeft' && !e.repeat) sprinting = true;
        keys[e.code] = true;
        if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Tab', 'ControlLeft'].includes(e.code)) e.preventDefault();
        e.stopPropagation(); }, true);
      on(window, 'keyup', e => { keys[e.code] = false; if (e.code === 'KeyW') sprinting = false; }, true);

      /* ---------- multiplayer (Firebase Realtime Database) ---------- */
      let net = null; const others = new Map();
      const fbKey = k => k.replace(',', '_').replace(/-/g, 'm');
      const cfg = window.BW_FIREBASE;
      if (cfg && cfg.apiKey && cfg.databaseURL) {
        Promise.all([import(FB_URL + 'firebase-app.js'), import(FB_URL + 'firebase-database.js'), import(FB_URL + 'firebase-auth.js')]).then(([A, D, AU]) => {
          if (!alive) return;
          const app = A.getApps().find(x => x.name === 'blokwereld') || A.initializeApp(cfg, 'blokwereld'), db = D.getDatabase(app);
          // elke tab een eigen speler: login alleen in het geheugen bewaren
          let auth; try { auth = AU.initializeAuth(app, { persistence: AU.inMemoryPersistence }); } catch (e) { auth = AU.getAuth(app); }
          AU.signInAnonymously(auth).then(({ user }) => {
            if (!alive) return;
            const uid = user.uid, meRef = D.ref(db, 'bw/players/' + uid); D.onDisconnect(meRef).remove();
            const watched = new Set(), playersRef = D.ref(db, 'bw/players');
            const upd = s => { if (s.key === uid) return; const v = s.val(); if (!v) return; let o = others.get(s.key); const sk = (v.s | 0) % PSK.length;
              if (o && (o.skin !== sk || o.name !== v.n || o.arm !== (v.a || '----'))) { o.av.dispose(); others.delete(s.key); o = null; }
              if (!o) { o = { av: buildAvatar(sk, v.n || 'Speler', v.a || '----'), skin: sk, name: v.n, arm: v.a || '----', t: v, px: v.x, pz: v.z }; o.av.g.position.set(v.x, v.y, v.z); others.set(s.key, o); }
              o.t = v; };
            cleanup.push(D.onChildAdded(playersRef, upd), D.onChildChanged(playersRef, upd), D.onChildRemoved(playersRef, s => { const o = others.get(s.key); if (o) { o.av.dispose(); others.delete(s.key); } }));
            cleanup.push(D.onValue(D.ref(db, 'bw/time'), s => { const v = s.val(); if (typeof v === 'number') timeOffset = v; }));
            net = {
              watch(k) { if (watched.has(k)) return; watched.add(k); const r = D.ref(db, 'bw/edits/' + fbKey(k));
                const ap = s => { const [lx, y, lz] = s.key.split('_').map(Number), c = chunks.get(k), id = s.val(); (edits[k] = edits[k] || {})[s.key] = id; if (!c) return; if (c.d[lx + CH * (lz + CH * y)] !== id) setBlock(c.cx * CH + lx, y, c.cz * CH + lz, id, true); };
                cleanup.push(D.onChildAdded(r, ap), D.onChildChanged(r, ap)); },
              edit(k, lk, id) { D.set(D.ref(db, 'bw/edits/' + fbKey(k) + '/' + lk), id); },
              time(v) { D.set(D.ref(db, 'bw/time'), v); },
              send() { if (!P.ready || !started) return; D.set(meRef, { n: playerName, s: skinIdx, a: armorStr(), x: +P.x.toFixed(2), y: +P.y.toFixed(2), z: +P.z.toFixed(2), r: +P.yaw.toFixed(2), p: +P.pitch.toFixed(2), t: D.serverTimestamp() }); }
            };
            chunks.forEach((c, k) => net.watch(k));
            const tick = setInterval(() => { if (started && P.ready) net.send(); const n = $('.net'); n.hidden = false; n.querySelector('b').textContent = others.size + 1; }, 150);
            cleanup.push(() => { clearInterval(tick); D.remove(meRef); });
          }).catch(e => console.warn('Blokwereld: anonieme login mislukt', e));
        }).catch(e => console.warn('Blokwereld: Firebase niet bereikbaar', e));
      }

      /* ---------- spelregels per tick ---------- */
      const dayT = () => (((Date.now() / 1000 + timeOffset) % DAY) + DAY) % DAY / DAY;
      let foodT = 0, regenT = 0, starveT = 0, cactusT = 0, saveT = 0, spawnT = 0, cropT = 0, stepT = 0, infoT = 0;
      function furnTick(dt) { for (const k in furnaces) { const f = furnaces[k], res = f.in && SMELT[f.in.k], canOut = res && (!f.out || (f.out.k === res && f.out.n < 64));
        if (f.burn <= 0 && canOut && f.fuel && FUEL[f.fuel.k]) { f.burnMax = f.burn = FUEL[f.fuel.k] * SMELT_T; f.fuel.n--; if (!f.fuel.n) f.fuel = null; }
        if (f.burn > 0) { f.burn -= dt; if (canOut) { f.prog += dt; if (f.prog >= SMELT_T) { f.prog = 0; f.in.n--; if (!f.in.n) f.in = null; f.out = f.out ? { k: res, n: f.out.n + 1 } : { k: res, n: 1 }; } } else f.prog = 0; } else f.prog = Math.max(0, f.prog - dt * 2);
        if (uiOpen === 'furnace' && k === uiKey && !cursor) { const fl = uiEl.querySelector('.flame'), ar = uiEl.querySelector('.arrow'); if (fl) fl.style.setProperty('--p', (f.burnMax ? Math.max(0, f.burn) / f.burnMax * 100 : 0) + '%'); if (ar) ar.style.setProperty('--p', f.prog / SMELT_T * 100 + '%'); if (f._n !== JSON.stringify([f.in, f.fuel, f.out])) { f._n = JSON.stringify([f.in, f.fuel, f.out]); drawUI(); } } } }
      function cropTick() { for (const pk in crops) { if (Math.random() > .04) continue; const [x, y, z] = pk.split(',').map(Number), v = get(x, y, z); if (v === -1) continue;
          if (v > 0 && BLK[v].crop !== undefined && BLK[v].crop < 3) setBlock(x, y, z, BID['wheat' + (BLK[v].crop + 1)]);
          else if (v === BID.sugar_cane) { let hgt = 1; while (get(x, y - hgt, z) === BID.sugar_cane) hgt++; if (hgt < 3 && get(x, y + 1, z) === 0) setBlock(x, y + 1, z, BID.sugar_cane); }
          else if (v === BID.sapling && Math.random() < .3) { let free = true; for (let i = 1; i < 7; i++) if (get(x, y + i, z) !== 0) free = false; if (free) { setBlock(x, y, z, 0); const bm = column(x, z).biome; plantTree((px, py, pz, id, soft) => { const cur = get(px, py, pz); if (cur === -1 || (soft && cur > 0)) return; setBlock(px, py, pz, id); }, x, y - 1, z, bm === 'taiga' || bm === 'snowy_taiga' || bm === 'snowy' ? 'spruce' : bm === 'savanna' ? 'acacia' : h2(x, z, 9) < .3 ? 'birch' : 'oak', 4 + (Math.random() * 3 | 0)); } }
          else if (v !== BID.sapling && v !== BID.sugar_cane && !(v > 0 && BLK[v].crop !== undefined && BLK[v].crop < 3)) delete crops[pk]; } }
      function step(dt) {
        const f = (keys.KeyW || keys.ArrowUp ? 1 : 0) - (keys.KeyS || keys.ArrowDown ? 1 : 0), s = (keys.KeyD || keys.ArrowRight ? 1 : 0) - (keys.KeyA || keys.ArrowLeft ? 1 : 0);
        const feet = blockAt(P.x, P.y + .2, P.z), head = blockAt(P.x, P.y + 1.62, P.z);
        P.inWater = feet > 0 && BLK[feet].liquid;
        const sneak = keys.ShiftLeft || keys.ShiftRight; if (f <= 0 || food <= 6 || sneak) sprinting = false; const sprint = sprinting;
        const sp = (sprint ? 5.6 : sneak ? 1.3 : 4.3) * (P.inWater ? .55 : 1);
        const sin = Math.sin(P.yaw), cos = Math.cos(P.yaw), len = Math.hypot(f, s) || 1, mv = f || s ? 1 : 0;
        const mx = (-sin * f + cos * s) / len * sp * mv + P.kx, mz = (-cos * f - sin * s) / len * sp * mv + P.kz; P.kx *= .82; P.kz *= .82;
        if (P.inWater) { P.vy -= 9 * dt; P.vy = Math.max(P.vy, -3); if (keys.Space) P.vy = 3.2; P.fallTop = P.y; }
        else { P.vy -= 30 * dt; if (keys.Space && P.ground) { P.vy = 9; food = Math.max(0, food - .05); } }
        const wasGround = P.ground; P.ground = false;
        const edgeSafe = (nx, nz) => !sneak || !wasGround || collides(nx, P.y - .1, nz);
        const nx = P.x + mx * dt; if (!collides(nx, P.y, P.z) && edgeSafe(nx, P.z)) P.x = nx;
        const nz = P.z + mz * dt; if (!collides(P.x, P.y, nz) && edgeSafe(P.x, nz)) P.z = nz;
        const ny = P.y + P.vy * dt;
        if (!collides(P.x, ny, P.z)) { P.y = ny; if (P.vy > 0 || !wasGround) P.fallTop = Math.max(P.fallTop, P.y); }
        else { if (P.vy < 0) { P.ground = true; P.y = Math.floor(ny) + 1.0001; while (collides(P.x, P.y, P.z) && P.y < H) P.y += .05;
            const fall = P.fallTop - P.y; if (fall > 3.5) { damage(Math.floor(fall - 3), 'Te hoog gevallen'); burst(blockAt(P.x, P.y - .5, P.z) > 0 ? blockAt(P.x, P.y - .5, P.z) : BID.dirt, Math.floor(P.x), Math.floor(P.y - .5), Math.floor(P.z), 10, [0, 1, 0]); } P.fallTop = P.y; } P.vy = 0; }
        if (P.ground) P.fallTop = P.y;
        if (P.y < -20) damage(20, 'Uit de wereld gevallen');
        if (mv && P.ground) { P.bob += dt * sp * 2.2; stepT += dt * sp; if (stepT > 1.8) { stepT = 0; sound('step'); } }
        foodT += dt * (sprint ? 2.5 : 1); if (foodT > 30) { foodT = 0; food = Math.max(0, food - 1); drawBars(); }
        if (food >= 18 && hp < 20) { regenT += dt; if (regenT > 3) { regenT = 0; hp = Math.min(20, hp + 1); food = Math.max(0, food - .3); drawBars(); } }
        if (food <= 0) { starveT += dt; if (starveT > 4) { starveT = 0; damage(1, 'Verhongerd'); } }
        cactusT += dt; if (cactusT > .6) { cactusT = 0; for (const [dx, dz] of [[.35, 0], [-.35, 0], [0, .35], [0, -.35]]) { const v = blockAt(P.x + dx, P.y + .5, P.z + dz); if (v > 0 && BLK[v].cactus) { damage(1, 'Doodgeprikt door een cactus'); break; } } }
        const underW = head > 0 && BLK[head].liquid; $('.uw').style.display = underW ? 'block' : 'none';
        if (underW) { P.air -= dt; if (P.air < 0) { P.air = 1; damage(2, 'Verdronken'); } } else P.air = Math.min(10, P.air + dt * 4);
        $('.air').innerHTML = P.air < 10 ? '<i></i>'.repeat(Math.max(0, Math.ceil(P.air))) : '';
        cam.fov += ((sprint ? 84 : 75) - cam.fov) * Math.min(1, dt * 8); cam.updateProjectionMatrix();
      }

      const resize = () => { const w = root.clientWidth, h = root.clientHeight; if (!w || !h) return; renderer.setSize(w, h, false); cam.aspect = hc.aspect = w / h; cam.updateProjectionMatrix(); hc.updateProjectionMatrix(); };
      const ro = new ResizeObserver(resize); ro.observe(root); cleanup.push(() => ro.disconnect()); resize();

      let last = performance.now();
      const loop = t => {
        if (!alive) return; raf = requestAnimationFrame(loop);
        const raw = Math.min(.25, (t - last) / 1000), dt = Math.min(.05, raw); last = t;
        const pcx = Math.floor(P.x / CH), pcz = Math.floor(P.z / CH); let budget = 3;
        for (let r = 0; r <= VIEW + 1 && budget > 0; r++) for (let dx = -r; dx <= r && budget > 0; dx++) for (let dz = -r; dz <= r && budget > 0; dz++) {
          if (Math.max(Math.abs(dx), Math.abs(dz)) !== r) continue; if (!chunks.has(ck(pcx + dx, pcz + dz))) { ensure(pcx + dx, pcz + dz); budget--; } }
        let mb = 3;
        for (let r = 0; r <= VIEW && mb > 0; r++) for (let dx = -r; dx <= r && mb > 0; dx++) for (let dz = -r; dz <= r && mb > 0; dz++) {
          if (Math.max(Math.abs(dx), Math.abs(dz)) !== r) continue; const c = chunks.get(ck(pcx + dx, pcz + dz)); if (!c || !c.dirty) continue;
          if (![[1, 0], [-1, 0], [0, 1], [0, -1]].every(([a, b]) => chunks.has(ck(c.cx + a, c.cz + b)))) continue; meshChunk(c); mb--; }
        chunks.forEach((c, k) => { const d = Math.max(Math.abs(c.cx - pcx), Math.abs(c.cz - pcz));
          if (d > VIEW + 1 && (c.mesh || c.wmesh || c.cmesh)) { for (const m of [c.mesh, c.wmesh, c.cmesh]) if (m) { scene.remove(m); m.geometry.dispose(); } c.mesh = c.wmesh = c.cmesh = null; c.dirty = true; }
          if (d > VIEW + 5) { chunks.delete(k); if (lastC === c) lastC = null; } });
        const here = chunks.get(ck(pcx, pcz)); if (!P.ready && here && !here.dirty) { P.ready = true; while (collides(P.x, P.y, P.z) && P.y < H) P.y += 1; }
        const active = P.ready && started && !dead && !uiOpen && !menuOpen();
        if (active) { step(dt); if (raw > dt) step(Math.min(raw - dt, .05)); }
        if (!started) { P.yaw += raw * .05; P.pitch = -.06; }
        // dag en nacht
        const dtT = dayT(), sunY = Math.sin(dtT * Math.PI * 2), light = .1 + .9 * Math.min(1, Math.max(0, (sunY + .12) / .32)), night = sunY < -.1;
        DAYU.value = light;
        sky.copy(skyNight).lerp(skyDay, light); const dusk = Math.max(0, 1 - Math.abs(sunY) / .22) * (light > .2 ? .4 : .15); sky.lerp(skySet, dusk);
        renderer.setClearColor(sky); scene.fog.color.copy(sky);
        const ang = dtT * Math.PI * 2; sun.position.set(P.x + Math.cos(ang) * 200, P.y + Math.sin(ang) * 200, P.z); sun.lookAt(P.x, P.y, P.z);
        moon.position.set(P.x - Math.cos(ang) * 200, P.y - Math.sin(ang) * 200, P.z); moon.lookAt(P.x, P.y, P.z);
        stars.position.set(P.x, P.y, P.z); stars.material.opacity = Math.max(0, 1 - light * 1.6);
        cloudG.position.set(Math.round(P.x / 12) * 12 + (t / 1000 * .6) % 12, 112, Math.round(P.z / 12) * 12); cloudM.color.setScalar(.3 + light * .7);
        // mijnen / aanvallen
        attackCD = Math.max(0, attackCD - raw); breakCD = Math.max(0, breakCD - raw);
        const hit = active ? ray() : null; hl.visible = !!hit; if (hit) { const b = BLK[hit.id]; hl.position.set(hit.x + .5, hit.y + (b.shape === 'slab' ? 9 / 32 : .5), hit.z + .5); hl.scale.set(1, b.shape === 'slab' ? 9 / 16 : 1, 1); }
        if (mouseL && !noMine && hit && playing() && breakCD <= 0) {
          if (!mining || mining.x !== hit.x || mining.y !== hit.y || mining.z !== hit.z) mining = { x: hit.x, y: hit.y, z: hit.z, t: 0, need: breakTime(hit.id), pt: .2 };
          mining.t += raw; mining.pt += raw; if (swing < .15) swing = 1;
          const nrm = [hit.px - hit.x, hit.py - hit.y, hit.pz - hit.z];
          if (mining.pt > .2 && isFinite(mining.need) && mining.need > .1) { mining.pt = 0; burst(hit.id, hit.x, hit.y, hit.z, 3, nrm); sound('dig'); }
          const p = mining.t / mining.need;
          if (p >= 1) { finishBreak(hit); mining = null; crack.visible = false; breakCD = .15; } else if (isFinite(mining.need)) { crack.visible = true; crack.position.set(hit.x + .5, hit.y + .5, hit.z + .5); setCrack(Math.min(9, Math.floor(p * 10))); }
        } else { crack.visible = false; if (!mouseL) mining = null; }
        if (mouseL && playing() && attackCD <= 0) { const mh = rayMob(), bh = ray(); if (mh && (!bh || mh.t < bh.t)) attackOrMine(); }
        furnTick(raw);
        cropT += raw; if (cropT > 2) { cropT = 0; cropTick(); }
        // mobs, items, gruis
        if (active) { spawnT += raw; if (spawnT > 1.2) { spawnT = 0; trySpawn(night); } }
        for (const m of mobs.slice()) mobTick(m, active ? dt : 0, light);
        dropTick(active || !started ? dt : 0); partTick(dt);
        for (const a of arrows.slice()) { a.vy -= 9 * raw; a.x += a.vx * raw; a.y += a.vy * raw; a.z += a.vz * raw; a.life -= raw; a.mesh.position.set(a.x, a.y, a.z); a.mesh.lookAt(a.x + a.vx, a.y + a.vy, a.z + a.vz);
          const hitP = Math.abs(a.x - P.x) < .45 && Math.abs(a.z - P.z) < .45 && a.y > P.y && a.y < P.y + 1.9;
          if (hitP) damage(3, 'Neergeschoten door een skelet', [a.x - a.vx, a.z - a.vz]);
          if (hitP || a.life <= 0 || solidAt(a.x, a.y, a.z)) { scene.remove(a.mesh); a.mesh.geometry.dispose(); arrows.splice(arrows.indexOf(a), 1); } }
        // andere spelers
        others.forEach(o => { const v = o.t, g = o.av.g, ox = g.position.x, oz = g.position.z;
          g.position.x += (v.x - g.position.x) * .25; g.position.y += (v.y - g.position.y) * .25; g.position.z += (v.z - g.position.z) * .25;
          let dr = (v.r || 0) - g.rotation.y; dr = Math.atan2(Math.sin(dr), Math.cos(dr)); g.rotation.y += dr * .3;
          const sp = Math.hypot(g.position.x - ox, g.position.z - oz) / Math.max(raw, .001); o.av.phase += raw * Math.min(sp, 6) * 2.2; const a = Math.sin(o.av.phase) * Math.min(1, sp / 3) * .8;
          o.av.legL.rotation.x = a; o.av.legR.rotation.x = -a; o.av.armL.rotation.x = -a; o.av.armR.rotation.x = a; o.av.head.rotation.x = -(v.p || 0) * .8;
          o.av.light(lightAt(g.position.x, g.position.y + 1.5, g.position.z)); });
        saveT += raw; if (saveT > 4) { saveT = 0; persist(); }
        infoT += raw; if (infoT > .25 && $('.info').classList.contains('on')) { infoT = 0; const c = column(Math.floor(P.x), Math.floor(P.z)); $('.info').textContent = `XYZ ${P.x.toFixed(1)} / ${P.y.toFixed(1)} / ${P.z.toFixed(1)}\nBiome ${BIOME_NL[c.biome]}\nChunks ${chunks.size} · mobs ${mobs.length} · items ${drops.length}`; }
        // camera en hand
        const bob = Math.sin(P.bob) * .04;
        cam.position.set(P.x, P.y + 1.62 + (P.ground ? Math.abs(bob) * .6 : 0), P.z); cam.rotation.set(P.pitch, P.yaw, 0, 'YXZ');
        if (heldChanged) { buildHeld(); heldChanged = false; }
        swing = Math.max(0, swing - raw * 3.6); const sw = Math.sin(swing * Math.PI), sw2 = Math.sin(Math.sqrt(swing) * Math.PI);
        handG.position.set(bob * .5 - sw2 * .12, -Math.abs(bob) * .5 + sw2 * .06 - sw * .1, -sw * .12); handG.rotation.set(-sw * .7, sw2 * .35, sw * .2);
        const hlv = Math.max(.1, lightAt(P.x, P.y + 1.6, P.z)); armMats.forEach(m => m.color.setScalar(hlv)); if (heldMesh) lightGeo(heldMesh.geometry, hlv);
        renderer.clear(); renderer.render(scene, cam); renderer.clearDepth(); if (started && !uiOpen && !menuOpen() && !dead) renderer.render(hs, hc);
      };
      raf = requestAnimationFrame(loop);
      root._state = () => ({ armor: armorStr(), ap: armorPts(), x: P.x, y: P.y, z: P.z, hp, food, locked, lockOk, ready: P.ready, chunks: chunks.size, mobs: mobs.map(m => m.type), mobd: mobs.map(m => [m.type, +Math.hypot(m.x - P.x, m.z - P.z).toFixed(1), +(m.y - P.y).toFixed(1), +(m.fuse || 0).toFixed(2), m.hp]), active: P.ready && started && !dead && !uiOpen && !menuOpen(), inv: inv.filter(Boolean).map(s => s.k + 'x' + s.n), ui: uiOpen, drops: drops.length, parts: parts.length, biome: column(Math.floor(P.x), Math.floor(P.z)).biome });
      root._dbg = { add, openUI, closeUI, setBlock, get, inv, craft: () => craftOut(), setGrid: (i, s) => { craftGrid[i] = s; }, P, spawnMob, time: v => { timeOffset = v; }, dayT, column, treeAt, spawnDrop, burst, finishBreak, ray, setMining: v => { mouseL = v; }, use: () => use(), select: i => { sel = i; drawHot(); }, damage: (n, f) => damage(n, 'test', f), armor, avatar: (i, n, a) => buildAvatar(i, n, a) };
      cleanup.push(() => { cancelAnimationFrame(raf); persist(); chunks.forEach(c => { for (const m of [c.mesh, c.wmesh, c.cmesh]) if (m) m.geometry.dispose(); }); others.forEach(o => o.av.dispose()); renderer.dispose(); if (document.pointerLockElement === canvas) document.exitPointerLock(); root.removeAttribute('data-lenis-prevent'); });
    }).catch(err => { const l = menuEl.querySelector('.logo'); l.textContent = '!'; l.title = 'Kon de wereld niet laden: ' + (err && err.message || err); console.error(err); });

    return { destroy() { alive = false; cleanup.forEach(f => { try { typeof f === 'function' && f(); } catch (e) {} }); cleanup = []; root.innerHTML = ''; root.classList.remove('bw'); } };
  }
  return { mount };
})();
