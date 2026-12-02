// Stołówka Sweater Machine: you order, Pani Halinka knits. Polish Christmas food only.
import './style.css';

// --- The knitting grid: one cell is one stitch ---

const GW = 112;
const GH = 96;
const CW = 6;
const CH = 5;
const SCALE = 2;
const MID = 56;

interface Palette {
  id: string;
  name: string;
  base: string;
  band: string;
  a1: string;
  a2: string;
  a3: string;
  remark: string;
}

const PALETTES: Palette[] = [
  { id: 'barszcz', name: 'Barszcz red', base: '#a3142c', band: '#5e0b19', a1: '#f3e6c4', a2: '#1f6b3a', a3: '#f2c84b', remark: 'Barszcz red. Good. It hides the stains.' },
  { id: 'lamperia', name: 'Lamperia green', base: '#2f7d5b', band: '#164a34', a1: '#f3e6c4', a2: '#b3122b', a3: '#f2c84b', remark: 'Green. Like my walls. I painted them in 1987.' },
  { id: 'musztarda', name: 'Mustard', base: '#c9992a', band: '#6b4a10', a1: '#f7edd0', a2: '#7a1f3d', a3: '#2f6f8f', remark: 'Mustard. Brave. Ugly. Approved.' },
  { id: 'granat', name: 'Assembly navy', base: '#1f2f5c', band: '#111a36', a1: '#f3e6c4', a2: '#c0392b', a3: '#6fc3d6', remark: 'Navy. For the school assembly. Stand straight.' },
  { id: 'kompot', name: 'Kompot brown', base: '#7a4a22', band: '#47290f', a1: '#f1dfb6', a2: '#d4622a', a3: '#7fae5a', remark: 'Brown. The colour of kompot. And of my mood.' },
  { id: 'landrynka', name: 'Candy pink', base: '#e0569b', band: '#8f2460', a1: '#fff3d6', a2: '#33b5a5', a3: '#f7d046', remark: 'Pink. You are not serious. Fine. Your funeral.' },
];

// --- Food, in pixels. '#' is the outline; '.' is nothing. ---

const INK: Record<string, string> = {
  '#': '#2a1a12',
  w: '#f6ecd2',
  t: '#d9b36c',
  r: '#c2182f',
  g: '#3f8f4a',
  b: '#8a5326',
  B: '#4f2c12',
  o: '#e08a2c',
  s: '#a9bac2',
  S: '#63757e',
  k: '#111111',
  y: '#f2c84b',
  p: '#e9a6ba',
  u: '#3a3340',
  l: '#bfe0ea',
};

interface Food {
  id: string;
  name: string;
  sprite: string[];
  remark: string;
}

const FOODS: Food[] = [
  {
    id: 'pierogi',
    name: 'Pierogi',
    remark: 'Pierogi. Ruskie. No, you do not choose the filling.',
    sprite: ['....#####....', '..##wwwww##..', '.#wwwwwwwww#.', '#wwwwwwwwwww#', '#wtwwwwwwwtw#', '#twtwtwtwtwt#', '.#t#t#t#t#t#.', '..#.#.#.#.#..'],
  },
  {
    id: 'barszcz',
    name: 'Barszcz',
    remark: 'Barszcz. If you spill it, you wash it.',
    sprite: ['...l...l.....', '....l...l....', '.###########.', '#rrrrwrrrrwr#', '#rrwrrrrwrrr#', '.#wwwwwwwww#.', '.#wwwwwwwww#.', '..#wwwwwww#..', '...#######...'],
  },
  {
    id: 'karp',
    name: 'Karp',
    remark: 'Karp. He has lived in my bathtub since Tuesday. Show respect.',
    sprite: ['....####......#', '..##ssss##..##S', '.#ssSsSsSs##SS#', '#ksssSsSsSsSSS#', '#sssSsSsSsssSS#', '.#ssssSsSs##SS#', '..##ssss##..##S', '....####......#'],
  },
  {
    id: 'kutia',
    name: 'Kutia',
    remark: 'Kutia. Finally, somebody who has a grandmother.',
    sprite: ['.###########.', '#tutytutytut#', '#ytutbtutytu#', '.#bbbbbbbbb#.', '.#bBbBbBbBb#.', '..#bbbbbbb#..', '...#######...'],
  },
  {
    id: 'kompot',
    name: 'Kompot z suszu',
    remark: 'Kompot z suszu. You will drink it and you will say thank you.',
    sprite: ['.#######.', '.#lllll#.', '.#bbbbb#.', '.#bobbb#.', '.#bbbBb#.', '.#bBbbb#.', '.#bbbob#.', '.#bbbbb#.', '.#######.'],
  },
  {
    id: 'makowiec',
    name: 'Makowiec',
    remark: 'Makowiec. The poppy seeds stay in your teeth until Easter.',
    sprite: ['..#######..', '.#wwwwwww#.', '#tuuuuuuut#', '#tuttttutt#', '#tutuuttut#', '#tuttuutut#', '#ttuuuutut#', '#tuuuuuuut#', '.#ttttttt#.', '..#######..'],
  },
  {
    id: 'sledz',
    name: 'Śledź',
    remark: 'Śledź. Before noon? I do not ask questions.',
    sprite: ['...#####.....#.', '.##lllll##..#l#', '#klSlSlSll##ll#', '.##lllll##..#l#', '...#####.....#.', '..w.p.w.p.w....'],
  },
  {
    id: 'piernik',
    name: 'Piernik',
    remark: 'Piernik. I baked it in October. Now it is ready.',
    sprite: ['.###...###.', '#bbb#.#bbb#', '#bwbb#bbwb#', '#bbwbbbwbb#', '#bbbwwwbbb#', '.#bbbbbbb#.', '..#bbwbb#..', '...#bbb#...', '....#b#....', '.....#.....'],
  },
];

// --- A 5 by 7 alphabet, with room above for accents and below for ogonki ---

const GLYPHS: Record<string, string> = {
  A: '.###./#...#/#...#/#####/#...#/#...#/#...#',
  B: '####./#...#/#...#/####./#...#/#...#/####.',
  C: '.####/#..../#..../#..../#..../#..../.####',
  D: '####./#...#/#...#/#...#/#...#/#...#/####.',
  E: '#####/#..../#..../####./#..../#..../#####',
  F: '#####/#..../#..../####./#..../#..../#....',
  G: '.####/#..../#..../#.###/#...#/#...#/.####',
  H: '#...#/#...#/#...#/#####/#...#/#...#/#...#',
  I: '#####/..#../..#../..#../..#../..#../#####',
  J: '..###/...#./...#./...#./...#./#..#./.##..',
  K: '#...#/#..#./#.#../##.../#.#../#..#./#...#',
  L: '#..../#..../#..../#..../#..../#..../#####',
  Ł: '#..../#..../#.#../##.../#..../#..../#####',
  M: '#...#/##.##/#.#.#/#.#.#/#...#/#...#/#...#',
  N: '#...#/##..#/#.#.#/#..##/#...#/#...#/#...#',
  O: '.###./#...#/#...#/#...#/#...#/#...#/.###.',
  P: '####./#...#/#...#/####./#..../#..../#....',
  Q: '.###./#...#/#...#/#...#/#.#.#/#..#./.##.#',
  R: '####./#...#/#...#/####./#.#../#..#./#...#',
  S: '.####/#..../#..../.###./....#/....#/####.',
  T: '#####/..#../..#../..#../..#../..#../..#..',
  U: '#...#/#...#/#...#/#...#/#...#/#...#/.###.',
  V: '#...#/#...#/#...#/#...#/.#.#./.#.#./..#..',
  W: '#...#/#...#/#...#/#.#.#/#.#.#/##.##/#...#',
  X: '#...#/#...#/.#.#./..#../.#.#./#...#/#...#',
  Y: '#...#/#...#/.#.#./..#../..#../..#../..#..',
  Z: '#####/....#/...#./..#../.#.../#..../#####',
  '0': '.###./#...#/#..##/#.#.#/##..#/#...#/.###.',
  '1': '..#../.##../..#../..#../..#../..#../.###.',
  '2': '.###./#...#/....#/...#./..#../.#.../#####',
  '3': '####./....#/....#/.###./....#/....#/####.',
  '4': '...#./..##./.#.#./#..#./#####/...#./...#.',
  '5': '#####/#..../####./....#/....#/#...#/.###.',
  '6': '.###./#..../#..../####./#...#/#...#/.###.',
  '7': '#####/....#/...#./..#../..#../..#../..#..',
  '8': '.###./#...#/#...#/.###./#...#/#...#/.###.',
  '9': '.###./#...#/#...#/.####/....#/....#/.###.',
  '!': '..#../..#../..#../..#../..#../...../..#..',
  '?': '.###./#...#/....#/...#./..#../...../..#..',
  '.': '...../...../...../...../...../...../..#..',
  ',': '...../...../...../...../...../..#../.#...',
  '-': '...../...../...../.###./...../...../.....',
  "'": '..#../..#../...../...../...../...../.....',
  ' ': '...../...../...../...../...../...../.....',
};

type Mark = 'acute' | 'dot' | 'ogonek';
const ACCENTED: Record<string, [string, Mark]> = {
  Ą: ['A', 'ogonek'],
  Ć: ['C', 'acute'],
  Ę: ['E', 'ogonek'],
  Ń: ['N', 'acute'],
  Ó: ['O', 'acute'],
  Ś: ['S', 'acute'],
  Ź: ['Z', 'acute'],
  Ż: ['Z', 'dot'],
};
// Rows relative to the top of the letter: -2 and -1 are above it, 7 and 8 below.
const MARKS: Record<Mark, [number, string][]> = {
  acute: [[-2, '...#.'], [-1, '..#..']],
  dot: [[-2, '..#..']],
  ogonek: [[7, '...#.'], [8, '....#']],
};

const LINE_MAX = 8;

function cleanText(raw: string): string {
  return [...raw.toLocaleUpperCase('pl')].filter((ch) => ch in GLYPHS || ch in ACCENTED).join('');
}

// Two lines of eight letters is all the chest there is.
function wrap(text: string): { lines: string[]; cut: boolean } {
  const lines: string[] = [];
  let current = '';
  for (let word of text.split(' ').filter((w) => w !== '')) {
    while (word.length > LINE_MAX) {
      if (current !== '') lines.push(current);
      current = '';
      lines.push(word.slice(0, LINE_MAX));
      word = word.slice(LINE_MAX);
    }
    if (current === '') current = word;
    else if (current.length + 1 + word.length <= LINE_MAX) current += ` ${word}`;
    else {
      lines.push(current);
      current = word;
    }
  }
  if (current !== '') lines.push(current);
  return { lines: lines.slice(0, 2), cut: lines.length > 2 };
}

// --- The shape of a sweater ---

type Part = 'body' | 'sleeve' | 'collar' | 'hem' | 'cuff';

function partAt(x: number, y: number): Part | null {
  const mx = x < MID ? x : GW - 1 - x;
  const cx = MID - 0.5 - mx;
  if ((cx / 8) ** 2 + ((y - 6) / 5.5) ** 2 < 1) return null; // where the head goes
  if (mx >= 30) {
    if (y < 6 + cx * 0.1 || y >= 92) return null;
    if ((cx / 11) ** 2 + ((y - 6) / 8.5) ** 2 < 1) return 'collar';
    return y >= 86 ? 'hem' : 'body';
  }
  const outer = 27 - (y - 8) * 0.3;
  const inner = y > 24 ? 30 - (y - 24) * 0.2 : 30;
  if (y < 8 || y > 84 || mx < outer || mx >= inner) return null;
  return y >= 79 ? 'cuff' : 'sleeve';
}

function shade(hex: string, amount: number): string {
  const n = parseInt(hex.slice(1), 16);
  const mix = (v: number): number => Math.round(amount < 0 ? v * (1 + amount) : v + (255 - v) * amount);
  return `rgb(${mix((n >> 16) & 255)}, ${mix((n >> 8) & 255)}, ${mix(n & 255)})`;
}

interface Order {
  palette: Palette;
  foods: Food[];
  text: string;
}

const BAND_A = 17;
const BAND_B = 63;
const BAND_H = 14;
const TEXT_TOP = 34;
const TEXT_H = 26;
const TILE = 17;

// Works out the colour of every stitch for an order.
function design(order: Order): (string | null)[] {
  const p = order.palette;
  const over = new Map<number, string>();
  const put = (x: number, y: number, colour: string): void => {
    if (x >= 0 && x < GW && y >= 0 && y < GH) over.set(y * GW + x, colour);
  };

  // Food, in two rows, the second one out of step with the first.
  if (order.foods.length > 0) {
    [BAND_A, BAND_B].forEach((top, band) => {
      for (let k = -4; k <= 4; k++) {
        const food = order.foods[(((k + 4 + band) % order.foods.length) + order.foods.length) % order.foods.length];
        if (food === undefined) continue;
        const width = Math.max(...food.sprite.map((row) => row.length));
        const x0 = MID - 8 - band * 8 + k * TILE + Math.floor((TILE - width) / 2);
        const y0 = top + Math.floor((BAND_H - food.sprite.length) / 2);
        food.sprite.forEach((row, dy) => {
          [...row].forEach((ch, dx) => {
            const colour = INK[ch];
            if (colour !== undefined) put(x0 + dx, y0 + dy, colour);
          });
        });
      }
    });
  }

  // The words.
  const { lines } = wrap(order.text);
  const big = lines.length === 1 && (lines[0]?.length ?? 0) <= 4 ? 2 : 1;
  lines.forEach((line, index) => {
    const chars = [...line];
    const width = (chars.length * 6 - 1) * big;
    const x0 = MID - Math.floor(width / 2);
    const y0 = lines.length === 2 ? TEXT_TOP + 3 + index * 12 : TEXT_TOP + Math.floor((TEXT_H - 7 * big) / 2);
    chars.forEach((ch, i) => {
      const accent = ACCENTED[ch];
      const rows = (GLYPHS[accent?.[0] ?? ch] ?? '').split('/').map((row, r): [number, string] => [r, row]);
      if (accent !== undefined) rows.push(...MARKS[accent[1]]);
      for (const [r, row] of rows) {
        [...row].forEach((dot, c) => {
          if (dot !== '#') return;
          for (let sy = 0; sy < big; sy++) {
            for (let sx = 0; sx < big; sx++) put(x0 + (i * 6 + c) * big + sx, y0 + r * big + sy, p.a1);
          }
        });
      }
    });
  });

  const grid: (string | null)[] = [];
  const ribDark = shade(p.a2, -0.3);
  for (let y = 0; y < GH; y++) {
    for (let x = 0; x < GW; x++) {
      const part = partAt(x, y);
      if (part === null) {
        grid.push(null);
        continue;
      }
      if (part === 'collar') {
        grid.push(x % 2 === 0 ? p.a2 : ribDark);
        continue;
      }
      if (part === 'hem' || part === 'cuff') {
        grid.push(x % 2 === 0 ? p.base : p.band);
        continue;
      }
      const inFood = (y >= BAND_A && y < BAND_A + BAND_H) || (y >= BAND_B && y < BAND_B + BAND_H);
      const inText = y >= TEXT_TOP && y < TEXT_TOP + TEXT_H;
      const stamped = over.get(y * GW + x);
      if (stamped !== undefined && ((inFood && order.foods.length > 0) || (inText && part === 'body'))) {
        grid.push(stamped);
        continue;
      }
      const diamond = (top: number): boolean => Math.abs((x % 8) - 4) + Math.abs(((y - top) % 8) - 4) === 3;
      let colour = p.base;
      if (y >= 13 && y < 17) {
        const tri = Math.abs((x % 6) - 3);
        if (tri === y - 13) colour = p.a2;
        else if (tri === (y - 11) % 4) colour = p.a3;
      } else if (y >= BAND_A && y < BAND_A + BAND_H) {
        colour = order.foods.length > 0 ? p.a1 : diamond(BAND_A) ? p.a3 : p.band;
      } else if ((y >= 31 && y < 34) || (y >= 60 && y < 63)) {
        colour = y === 32 || y === 61 ? (x % 4 < 2 ? p.a3 : p.a2) : p.band;
      } else if (inText) {
        colour = part === 'sleeve' && diamond(TEXT_TOP) ? p.a3 : p.band;
      } else if (y >= BAND_B && y < BAND_B + BAND_H) {
        colour = order.foods.length > 0 ? p.a3 : diamond(BAND_B) ? p.a1 : p.band;
      } else if (y >= 77 && y < 81) {
        const tri = Math.abs((x % 6) - 3);
        if (tri === 80 - y) colour = p.a2;
        else if (tri === (82 - y) % 4) colour = p.a1;
      } else if ((x + y * 3) % 7 === 0 && y % 2 === 0) {
        colour = p.a1; // it is snowing on the shoulders
      }
      grid.push(colour);
    }
  }
  return grid;
}

// --- Drawing stitches ---

const stitches = new Map<string, HTMLCanvasElement>();
function stitch(colour: string): HTMLCanvasElement {
  const cached = stitches.get(colour);
  if (cached !== undefined) return cached;
  const tile = document.createElement('canvas');
  const w = CW * SCALE;
  const h = CH * SCALE;
  tile.width = w;
  tile.height = h + SCALE * 2; // the V of a stitch hangs over the row below
  const t = tile.getContext('2d');
  if (t === null) throw new Error('No 2D canvas here');
  const hex = colour.startsWith('#') ? colour : '#808080';
  t.fillStyle = colour.startsWith('#') ? shade(hex, -0.32) : colour;
  t.fillRect(0, 0, w, h);
  t.lineCap = 'round';
  t.lineWidth = SCALE * 1.9;
  t.strokeStyle = colour;
  t.beginPath();
  t.moveTo(SCALE * 0.9, SCALE * 0.6);
  t.lineTo(w / 2, h + SCALE * 0.6);
  t.lineTo(w - SCALE * 0.9, SCALE * 0.6);
  t.stroke();
  if (colour.startsWith('#')) {
    t.lineWidth = SCALE * 0.5;
    t.strokeStyle = shade(hex, 0.25);
    t.beginPath();
    t.moveTo(SCALE * 1.1, SCALE * 0.5);
    t.lineTo(w / 2 - SCALE * 0.6, h - SCALE * 0.4);
    t.stroke();
  }
  stitches.set(colour, tile);
  return tile;
}

function paint(ctx: CanvasRenderingContext2D, grid: (string | null)[], progress: number): void {
  ctx.clearRect(0, 0, GW * CW * SCALE, GH * CH * SCALE);
  // Knitted from the hem up, like a real one.
  const cut = Math.round(GH * (1 - progress));
  let needleFrom = -1;
  let needleTo = -1;
  for (let y = 0; y < GH; y++) {
    for (let x = 0; x < GW; x++) {
      const colour = grid[y * GW + x];
      if (colour === null || colour === undefined) continue;
      if (y >= cut) {
        ctx.drawImage(stitch(colour), x * CW * SCALE, y * CH * SCALE);
      } else {
        ctx.fillStyle = 'rgba(70, 45, 20, 0.09)';
        ctx.fillRect(x * CW * SCALE, y * CH * SCALE, CW * SCALE, CH * SCALE);
      }
      if (y === cut) {
        if (needleFrom < 0) needleFrom = x;
        needleTo = x;
      }
    }
  }
  if (progress < 1 && needleFrom >= 0) {
    const y = cut * CH * SCALE;
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#c9ced2';
    ctx.lineWidth = SCALE * 2.2;
    ctx.beginPath();
    ctx.moveTo((needleFrom - 3) * CW * SCALE, y);
    ctx.lineTo((needleTo + 5) * CW * SCALE, y);
    ctx.stroke();
    ctx.fillStyle = '#8d949a';
    ctx.beginPath();
    ctx.arc((needleFrom - 3) * CW * SCALE, y, SCALE * 2.6, 0, Math.PI * 2);
    ctx.fill();
  }
}

// --- The page ---

const LADY = `
<svg viewBox="0 0 240 300" role="img" aria-label="Pani Halinka, a grumpy school cafeteria lady in a Santa hat, knitting">
  <path d="M28 300 Q30 205 120 198 Q210 205 212 300 Z" fill="#9fc2d8" stroke="#3a2a22" stroke-width="3"/>
  <path d="M70 300 Q72 232 120 228 Q168 232 170 300 Z" fill="#fbf7ea" stroke="#3a2a22" stroke-width="3"/>
  <path d="M92 204 L120 232 L148 204" fill="#fbf7ea" stroke="#3a2a22" stroke-width="3" stroke-linejoin="round"/>
  <g fill="#b9a9c9" stroke="#3a2a22" stroke-width="3">
    <circle cx="66" cy="118" r="17"/><circle cx="60" cy="146" r="16"/><circle cx="70" cy="170" r="15"/>
    <circle cx="174" cy="118" r="17"/><circle cx="180" cy="146" r="16"/><circle cx="170" cy="170" r="15"/>
  </g>
  <ellipse cx="120" cy="140" rx="50" ry="56" fill="#f1cdae" stroke="#3a2a22" stroke-width="3"/>
  <g fill="#b9a9c9" stroke="#3a2a22" stroke-width="3">
    <circle cx="86" cy="100" r="13"/><circle cx="108" cy="94" r="13"/><circle cx="132" cy="94" r="13"/><circle cx="154" cy="100" r="13"/>
  </g>
  <path d="M70 92 Q84 22 150 34 Q196 44 206 104 Q186 76 170 92 Z" fill="#c2182f" stroke="#3a2a22" stroke-width="3" stroke-linejoin="round"/>
  <rect x="62" y="78" width="116" height="22" rx="11" fill="#fbf7ea" stroke="#3a2a22" stroke-width="3" transform="rotate(-3 120 89)"/>
  <circle cx="207" cy="110" r="13" fill="#fbf7ea" stroke="#3a2a22" stroke-width="3"/>
  <circle cx="70" cy="152" r="5" fill="#f2c84b" stroke="#3a2a22" stroke-width="2"/>
  <circle cx="170" cy="152" r="5" fill="#f2c84b" stroke="#3a2a22" stroke-width="2"/>
  <path d="M86 132 Q98 122 111 132 Z" fill="#6aa7d8"/><path d="M129 132 Q142 122 154 132 Z" fill="#6aa7d8"/>
  <path d="M86 132 Q98 141 111 132 Z" fill="#fff"/><path d="M129 132 Q142 141 154 132 Z" fill="#fff"/>
  <circle class="pupil" cx="99" cy="134" r="3.4" fill="#2a1a12"/><circle class="pupil" cx="142" cy="134" r="3.4" fill="#2a1a12"/>
  <path d="M86 132 H111 M129 132 H154" stroke="#3a2a22" stroke-width="3" stroke-linecap="round"/>
  <path d="M82 112 L112 123 M158 112 L128 123" stroke="#5a4a52" stroke-width="6" stroke-linecap="round"/>
  <path d="M120 138 Q112 156 122 158" fill="none" stroke="#b98a6a" stroke-width="3" stroke-linecap="round"/>
  <circle cx="88" cy="160" r="9" fill="#e9a6a0" opacity="0.6"/><circle cx="152" cy="160" r="9" fill="#e9a6a0" opacity="0.6"/>
  <path class="mouth" d="M100 180 Q120 166 140 180" fill="none" stroke="#a3142c" stroke-width="5" stroke-linecap="round"/>
  <circle class="yarn" cx="42" cy="278" r="20" stroke="#3a2a22" stroke-width="3"/>
  <path d="M28 270 Q42 262 58 272 M26 282 Q42 274 60 286" fill="none" stroke="#3a2a22" stroke-width="2" opacity="0.5"/>
  <g class="needle left"><path d="M74 290 L168 222" stroke="#aab2b8" stroke-width="5" stroke-linecap="round"/><circle cx="74" cy="290" r="6" fill="#7d868c"/></g>
  <g class="needle right"><path d="M172 290 L78 222" stroke="#c9ced2" stroke-width="5" stroke-linecap="round"/><circle cx="172" cy="290" r="6" fill="#7d868c"/></g>
  <circle cx="98" cy="268" r="15" fill="#f1cdae" stroke="#3a2a22" stroke-width="3"/>
  <circle cx="148" cy="268" r="15" fill="#f1cdae" stroke="#3a2a22" stroke-width="3"/>
</svg>`;

const SLOGANS = ['WESOŁYCH ŚWIĄT', 'KARP DIEM', 'DOKŁADKI NIE MA', 'SMACZNEGO', 'JEDZ ZUPĘ', 'PIEROGI POWER', 'KOMPOT GANG', 'ZJEDZ KARPIA', 'HO HO HALINA', 'BARSZCZ'];
const DONE = ['Done. Wear it at Wigilia. No returns.', 'There. Ugly. As ordered.', 'Finished. Do not stretch the sleeves.', 'Take it. And take a tray on your way out.', 'Next!'];

const app = document.querySelector<HTMLElement>('#app');
if (app === null) throw new Error('Missing #app in index.html');

app.innerHTML = `
  <header>
    <p class="sign">Stołówka</p>
    <h1>The Sweater Machine</h1>
    <p class="sub">Ugly Christmas sweaters, knitted to order by Pani Halinka. Polish Christmas food only.</p>
  </header>
  <section class="stage">
    <div class="lady">
      <p class="bubble" aria-live="polite"></p>
      ${LADY}
      <p class="name">Pani Halinka, kitchen &amp; knitwear</p>
    </div>
    <div class="rack"><canvas width="${GW * CW * SCALE}" height="${GH * CH * SCALE}" aria-label="Your sweater"></canvas></div>
  </section>
  <section class="order" aria-label="Your order">
    <h2>Your order</h2>
    <fieldset><legend>1. Wool</legend><div class="swatches"></div></fieldset>
    <fieldset><legend>2. What is on it</legend><div class="foods"></div></fieldset>
    <fieldset>
      <legend>3. What it says</legend>
      <input type="text" maxlength="17" spellcheck="false" autocomplete="off" aria-label="Text on the sweater" />
      <p class="hint">Two lines of eight letters. Wool is not free.</p>
    </fieldset>
    <div class="actions">
      <button type="button" class="random">Surprise me</button>
      <button type="button" class="save">Take it home (PNG)</button>
    </div>
  </section>`;

const need = <T extends Element>(selector: string): T => {
  const found = app.querySelector<T>(selector);
  if (found === null) throw new Error(`Missing ${selector}`);
  return found;
};
const canvas = need<HTMLCanvasElement>('canvas');
const bubble = need<HTMLElement>('.bubble');
const lady = need<HTMLElement>('.lady');
const input = need<HTMLInputElement>('input');
const swatches = need<HTMLElement>('.swatches');
const foodsBox = need<HTMLElement>('.foods');
const maybeCtx = canvas.getContext('2d');
if (maybeCtx === null) throw new Error('No 2D canvas here');
const ctx: CanvasRenderingContext2D = maybeCtx;

const pick = <T>(list: T[]): T => {
  const item = list[Math.floor(Math.random() * list.length)];
  if (item === undefined) throw new Error('Empty list');
  return item;
};
const firstPalette = PALETTES[0];
if (firstPalette === undefined) throw new Error('No wool');

const order: Order = { palette: firstPalette, foods: FOODS.slice(0, 3), text: 'WESOŁYCH ŚWIĄT' };
let grid = design(order);
let knitStart = 0;
let knitting = false;

function say(line: string): void {
  bubble.textContent = line;
  bubble.classList.remove('pop');
  void bubble.offsetWidth;
  bubble.classList.add('pop');
}

function frame(now: number): void {
  const progress = Math.min(1, (now - knitStart) / 2600);
  paint(ctx, grid, progress);
  if (progress < 1) {
    requestAnimationFrame(frame);
  } else {
    knitting = false;
    lady.classList.remove('knitting');
    if (pendingDone !== null) say(pendingDone);
  }
}

let pendingDone: string | null = null;
// Pani Halinka says `line` now, knits, and says `after` when the last row is done.
function knit(line: string, after: string | null = pick(DONE)): void {
  grid = design(order);
  lady.style.setProperty('--wool', order.palette.base);
  say(line);
  pendingDone = after;
  knitStart = performance.now();
  lady.classList.add('knitting');
  if (!knitting) {
    knitting = true;
    requestAnimationFrame(frame);
  }
}

function refresh(): void {
  for (const button of swatches.querySelectorAll<HTMLButtonElement>('button')) {
    button.setAttribute('aria-pressed', String(button.dataset.id === order.palette.id));
  }
  for (const button of foodsBox.querySelectorAll<HTMLButtonElement>('button')) {
    button.setAttribute('aria-pressed', String(order.foods.some((food) => food.id === button.dataset.id)));
  }
  if (input.value !== order.text) input.value = order.text;
}

for (const palette of PALETTES) {
  const button = document.createElement('button');
  button.type = 'button';
  button.dataset.id = palette.id;
  button.title = palette.name;
  button.setAttribute('aria-label', palette.name);
  button.style.setProperty('--c', palette.base);
  button.style.setProperty('--c2', palette.a2);
  button.addEventListener('click', () => {
    order.palette = palette;
    refresh();
    knit(palette.remark);
  });
  swatches.append(button);
}

for (const food of FOODS) {
  const button = document.createElement('button');
  button.type = 'button';
  button.dataset.id = food.id;
  const icon = document.createElement('canvas');
  const width = Math.max(...food.sprite.map((row) => row.length));
  icon.width = width * 2;
  icon.height = food.sprite.length * 2;
  const pen = icon.getContext('2d');
  food.sprite.forEach((row, y) => {
    [...row].forEach((ch, x) => {
      const colour = INK[ch];
      if (pen === null || colour === undefined) return;
      pen.fillStyle = colour;
      pen.fillRect(x * 2, y * 2, 2, 2);
    });
  });
  const label = document.createElement('span');
  label.textContent = food.name;
  button.append(icon, label);
  button.addEventListener('click', () => {
    const had = order.foods.some((item) => item.id === food.id);
    order.foods = had ? order.foods.filter((item) => item.id !== food.id) : [...order.foods, food];
    refresh();
    if (order.foods.length === 0) knit('Nothing on it? Then it is a rag, not a sweater. Pick some food.', null);
    else if (had) knit(`No ${food.name.toLowerCase()} now. First you want, then you don't want. Typical.`);
    else if (order.foods.length === FOODS.length) knit('Everything. Twelve dishes is tradition, eight is a start. Fine.');
    else knit(food.remark);
  });
  foodsBox.append(button);
}

let typing = 0;
input.addEventListener('input', () => {
  const text = cleanText(input.value);
  order.text = text;
  window.clearTimeout(typing);
  typing = window.setTimeout(() => {
    const { lines, cut } = wrap(text);
    if (text.trim() === '') knit('No words. Good. I like you more when it is quiet.');
    else if (cut) knit(`Too long. I am knitting "${lines.join(' ')}" and that is all.`);
    else knit(`"${text.trim()}". I knit what I am told. I do not have to like it.`);
  }, 450);
});
input.addEventListener('blur', () => {
  input.value = order.text;
});

need<HTMLButtonElement>('.random').addEventListener('click', () => {
  order.palette = pick(PALETTES);
  const shuffled = [...FOODS].sort(() => Math.random() - 0.5);
  order.foods = shuffled.slice(0, 2 + Math.floor(Math.random() * 3));
  order.text = pick(SLOGANS);
  refresh();
  knit('You cannot decide, so I decide. Like always.');
});

need<HTMLButtonElement>('.save').addEventListener('click', () => {
  const out = document.createElement('canvas');
  out.width = canvas.width + 120;
  out.height = canvas.height + 190;
  const pen = out.getContext('2d');
  if (pen === null) return;
  pen.fillStyle = '#efe6cf';
  pen.fillRect(0, 0, out.width, out.height);
  const finished = document.createElement('canvas');
  finished.width = canvas.width;
  finished.height = canvas.height;
  const finishedPen = finished.getContext('2d');
  if (finishedPen === null) return;
  paint(finishedPen, grid, 1);
  pen.drawImage(finished, 60, 50);
  pen.fillStyle = '#3a2a22';
  pen.textAlign = 'center';
  pen.font = 'italic 34px Georgia, serif';
  pen.fillText('Knitted by Pani Halinka. No returns.', out.width / 2, out.height - 62);
  out.toBlob((blob) => {
    if (blob === null) return;
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'ugly-sweater.png';
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
    say('Take it. Do not put it in the dryer.');
  });
});

refresh();
knit('Next. What do you want on it? And do not say pizza.', 'There. Now choose something, I have soup on.');
