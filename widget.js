/**
 * Milestone: widget Android per l'app Claude con i sei obiettivi dell'anno.
 * Sopra "LIVE PART" c'è il disegno, sotto ci sono obiettivi, stato e azioni.
 * Per cambiare un obiettivo o i suoi passi basta GOALS.
 */
const { painted, GROUND } = (() => {
  const front = null, places = () => [];
  // The art only draws: these names are empty in it.
  const art = (function (fetch, connector, claude, storage, location, app, widget, globalThis, action, openUrl, Painting) { return (() => {
// One quiet line on black: a climbing rope drawn as a single thread, that passes through a ring for each goal.
// Composition: the year set large and plain, a lot of empty black, and the thread as the only drawing.
// The thread is also the rule under the head: it comes in from the right, turns down and runs through the goals.
// Lettering: one clean sans, two weights, warm white and warm grey.
// Colour: one amber, only for what is done.
// Data: each ring is cut into the steps of its goal, and a step done lights its part. All steps done: a full disc.
// The thread that leads into a goal turns amber when that goal is met.
const GROUND = "#0A0A0B";
const INK = "#F4F2EE", SOFT = "#A9A6A1", THREAD = "#4B4946", PILL = "#222225", AMBER = "#F2B25C";

function say(c, text, x, y, size, weight, color, maxWidth, align = "left", narrow = false) {
  c.font = `${weight} ${size}px sans-serif`;
  if (narrow || (maxWidth && c.measureText(text).width > maxWidth)) c.font = `${weight} ${size}px sans-serif-condensed`;
  c.textAlign = align;
  c.textBaseline = "alphabetic";
  c.fillStyle = color;
  c.fillText(text, x, y, maxWidth);
}

function ground(c, w, h) {
  c.fillStyle = GROUND;
  c.fillRect(-60, -60, w + 120, h + 120);
}

function year(c, d, x, y, size, maxWidth) {
  c.save();
  c.letterSpacing = `${-size * 0.035}px`;
  say(c, d.year, x, y, size, 600, INK, maxWidth);
  c.restore();
}

const facts = d => d.metText + " · " + (d.days ?? "–");

function stroke(c, color) {
  c.strokeStyle = color;
  c.lineWidth = 1.6;
  c.lineCap = "round";
  c.stroke();
}

// The thread: `from` is the height at which it comes in from the right (null: from above),
// `out` the height at which it leaves to the left (null: straight down)
function thread(c, w, h, x, ys, items, from, out) {
  const R = 20, met = i => items[i].done >= items[i].goalAt;
  c.beginPath();
  if (from === null) c.moveTo(x, -60);
  else { c.moveTo(w + 60, from); c.lineTo(x + R, from); c.quadraticCurveTo(x, from, x, from + R); }
  c.lineTo(x, ys[0]);
  stroke(c, met(0) ? AMBER : THREAD);
  // between two rings it hangs a little to one side, then to the other
  for (let i = 1; i < ys.length; i++) {
    const a = ys[i - 1], b = ys[i], s = i % 2 ? 5 : -5;
    c.beginPath();
    c.moveTo(x, a);
    c.bezierCurveTo(x + s, a + (b - a) * 0.4, x + s, a + (b - a) * 0.6, x, b);
    stroke(c, met(i) ? AMBER : THREAD);
  }
  c.beginPath();
  c.moveTo(x, ys[ys.length - 1]);
  if (out === null) c.lineTo(x, h + 60);
  else { c.lineTo(x, out - R); c.quadraticCurveTo(x, out, x - R, out); c.lineTo(-60, out); }
  stroke(c, THREAD);
}

function ring(c, x, y, r, item) {
  c.beginPath();
  c.arc(x, y, r + 4, 0, Math.PI * 2);
  c.fillStyle = GROUND;
  c.fill();
  c.lineCap = "round";
  c.lineJoin = "round";
  if (!item.can) {
    c.beginPath();
    c.arc(x, y, r + 1, 0, Math.PI * 2);
    c.fillStyle = AMBER;
    c.fill();
    c.beginPath();
    c.moveTo(x - r * 0.42, y + r * 0.02); c.lineTo(x - r * 0.1, y + r * 0.34); c.lineTo(x + r * 0.45, y - r * 0.32);
    c.strokeStyle = GROUND;
    c.lineWidth = 2;
    c.stroke();
    return;
  }
  const n = item.goalAt, gap = n > 1 ? 0.36 : 0, part = Math.PI * 2 / n;
  for (let k = 0; k < n; k++) {
    const a = -Math.PI / 2 + k * part + gap / 2;
    c.beginPath();
    c.arc(x, y, r, a, a + part - gap);
    c.strokeStyle = k < item.done ? AMBER : "#76736E";
    c.lineWidth = 2;
    c.stroke();
  }
  if (item.plain) return;
  c.beginPath();
  c.moveTo(x - r * 0.36, y); c.lineTo(x + r * 0.36, y);
  c.moveTo(x, y - r * 0.36); c.lineTo(x, y + r * 0.36);
  c.strokeStyle = INK;
  c.lineWidth = 1.6;
  c.stroke();
}

function pill(c, b, word, on, arrow) {
  const h = 34, y = b.y + (b.h - h) / 2, mid = y + h / 2;
  c.beginPath();
  if (on) {
    c.roundRect(b.x, y, b.w, h, h / 2);
    c.fillStyle = PILL;
    c.fill();
  } else {
    c.roundRect(b.x + 0.5, y + 0.5, b.w - 1, h - 1, h / 2);
    c.strokeStyle = "#2A2A2E";
    c.lineWidth = 1;
    c.stroke();
  }
  const cx = b.x + b.w / 2 - (arrow && word ? 5 : 0), room = b.w - (arrow ? 26 : 16);
  if (word) say(c, word, cx, mid + 4.7, 13, 600, on ? INK : SOFT, room, "center");
  if (!arrow) return;
  const ax = word ? cx + Math.min(c.measureText(word).width, room) / 2 + 7 : cx - 2;
  c.beginPath();
  c.moveTo(ax, mid - 4); c.lineTo(ax + 4, mid); c.lineTo(ax, mid + 4);
  c.strokeStyle = INK;
  c.lineWidth = 1.7;
  c.lineCap = "round";
  c.lineJoin = "round";
  c.stroke();
}

const roomy = h => Math.max(0, Math.min(1, (h - 400) / 160));

// One plan for the drawing and for the taps. `x` is the thread, `from` and `out` its ends, `undos` the step back of each row
function plan(frame, w, h) {
  const E = 16, stack = (x, y, rw, rh, n) => Array.from({ length: n }, (_, i) => ({ x, y: y + i * rh, w: rw, h: rh }));
  const beside = rows => rows.map(b => ({ x: b.x + b.w - 44, y: b.y + (b.h - Math.min(b.h, 48)) / 2, w: 44, h: Math.min(b.h, 48) }));
  if (frame === "large") {
    // over 400 high the cell has room to spare: it goes to the rows first, then to the head
    const s = roomy(h), rh = Math.min(45 + s * 24, (h - 74) / 6), top = h - 10 - s * 6 - rh * 6, rows = stack(14, top, w - 26, rh, 6);
    return { x: 30 + s * 3, r: 9.5 + s * 3.5, s, side: true, from: top - 8, out: null, rows, undos: beside(rows) };
  }
  if (frame === "wide") {
    const rows = stack(132, 12, w - 132 - 12, (h - 24) / 3, 3);
    return { x: 150, r: 10.5, s: 0, side: true, narrow: true, from: null, out: null, rows, undos: beside(rows), more: { x: E, y: h - 58, w: 78, h: 44 } };
  }
  if (frame === "flat") return { x: 32, r: 10.5, from: 36, out: null, rows: stack(16, h - 57, 126, 44, 1), undos: [{ x: 146, y: h - 56, w: 54, h: 44 }], more: { x: 204, y: h - 56, w: 44, h: 44 } };
  const bar = h - 56, half = (w - E * 2 - 6) / 2, more = { x: E + half + 6, y: bar, w: half, h: 44 };
  if (frame === "small") return { x: 27, r: 10.5, narrow: true, from: 50, out: bar - 1, rows: stack(14, 56, w - 28, bar - 64, 1), undos: [{ x: E, y: bar, w: half, h: 44 }], more };
  // tall: the step back stands under each goal
  const n = h >= 384 ? 3 : 2, top = 60, cell = (bar - 6 - top) / n, pad = (cell - 88) / 2;
  const rows = Array.from({ length: n }, (_, i) => ({ x: 14, y: top + i * cell + pad, w: w - 28, h: 46 }));
  return { x: 27, r: 10.5, narrow: true, from: top - 8, out: bar + 22, rows, undos: rows.map(b => ({ x: 46, y: b.y + 44, w: 82, h: 44 })), more };
}

function goals(c, p, w, h, d, bare) {
  const rows = p.rows.slice(0, d.items.length), ys = rows.map(b => b.y + b.h / 2), x = p.x + p.r + (p.side && !p.narrow ? 13 : 9);
  if (!rows.length) return;
  thread(c, w, h, p.x, ys, d.items, p.from, p.out);
  rows.forEach((b, i) => {
    const item = d.items[i], y = ys[i], s = p.s ?? 0, end = b.x + b.w - (p.side ? 44 : -1), low = b.h < 44 ? 1 : 0;
    ring(c, p.x, y, p.r, item);
    const tone = item.done >= item.goalAt ? AMBER : SOFT, wide = p.side && !p.narrow;
    say(c, item.name, x, y - 3 - s, 15 + s * 4, 600, INK, end - x - (wide ? 30 : 3));
    say(c, item.state, x, y + 14 - low + s * 4, 13 + s * 2, 500, tone, end - x - (bare ? 0 : 24), "left", p.narrow);
    if (!bare) about(c, end - (wide ? 11 : 7), wide ? y : y + 9.5, 1 + s * 0.25);
    if (p.side) minus(c, p.undos[i], item.done > 0, p.r);
  });
}

// The step back of one goal: the twin of the plus in its ring
function minus(c, b, on, r) {
  const x = b.x + b.w / 2, y = b.y + b.h / 2;
  c.beginPath();
  c.arc(x, y, r + 2, 0, Math.PI * 2);
  c.fillStyle = on ? "#3A3A3F" : GROUND;
  c.fill();
  c.strokeStyle = on ? "#8A8782" : "#3A3A3F";
  c.lineWidth = 1.3;
  c.stroke();
  c.beginPath();
  c.moveTo(x - r * 0.42, y); c.lineTo(x + r * 0.42, y);
  c.strokeStyle = on ? INK : "#8A8782";
  c.lineWidth = 1.8;
  c.lineCap = "round";
  c.stroke();
}

// The sign that a goal has an explanation
function about(c, x, y, scale = 1) {
  c.save();
  c.translate(x, y);
  c.scale(scale, scale);
  c.translate(-x, -y);
  c.beginPath();
  c.arc(x, y, 7.5, 0, Math.PI * 2);
  c.strokeStyle = "#76736E";
  c.lineWidth = 1.3;
  c.stroke();
  c.beginPath();
  c.arc(x, y - 3.3, 1.1, 0, Math.PI * 2);
  c.fillStyle = INK;
  c.fill();
  c.beginPath();
  c.moveTo(x, y - 0.4); c.lineTo(x, y + 3.8);
  c.strokeStyle = INK;
  c.lineWidth = 1.7;
  c.lineCap = "round";
  c.stroke();
  c.restore();
}

function wrap(c, text, x, y, size, step, room, color) {
  c.font = `500 ${size}px sans-serif`;
  const lines = [""];
  for (const word of text.split(" ")) {
    const next = lines[lines.length - 1] ? lines[lines.length - 1] + " " + word : word;
    if (c.measureText(next).width <= room) lines[lines.length - 1] = next;
    else lines.push(word);
  }
  lines.forEach((line, i) => say(c, line, x, y + i * step, size, 500, color, room));
  return y + (lines.length - 1) * step;
}

// The grades of a goal on a thread of their own. The bonus stands after a gap in it
function ladder(c, item, x, y, room) {
  const n = item.grades.length, gap = room / n, at = k => x + 11 + k * gap;
  for (let k = 1; k < n; k++) {
    c.beginPath();
    c.moveTo(at(k - 1) + 10, y); c.lineTo(at(k) - 10, y);
    c.setLineDash(k >= item.goalAt ? [1, 4] : []);
    stroke(c, k < item.done ? AMBER : THREAD);
  }
  c.setLineDash([]);
  item.grades.forEach((grade, k) => {
    c.beginPath();
    c.arc(at(k), y, 5, 0, Math.PI * 2);
    if (k < item.done) { c.fillStyle = AMBER; c.fill(); } else { c.strokeStyle = "#76736E"; c.lineWidth = 1.8; c.stroke(); }
    say(c, grade, at(k), y + 25, 13, 600, k < item.done ? AMBER : INK, gap - 4, "center");
  });
}

function backPlace(frame, w, h) {
  if (frame === "flat") return { x: w - 14 - 74, y: h - 58, w: 74, h: 44 };
  if (frame === "large" || frame === "wide") return { x: w - 16 - 88, y: 14, w: 88, h: 44 };
  return { x: 16, y: h - 56, w: w - 32, h: 44 };
}

// One goal explained: its name, where it stands, and what it means
function sheet(c, frame, w, h, d) {
  const item = d.open, back = backPlace(frame, w, h), tone = item.done >= item.goalAt ? AMBER : SOFT;
  ground(c, w, h);
  if (frame === "large" || frame === "wide") {
    const y = 36, x = 54, big = frame === "large", s = big ? roomy(h) : 0;
    thread(c, w, h, 30, [y], [item], null, null);
    ring(c, 30, y, 10.5, { ...item, plain: true });
    say(c, item.name, x, y - 1, 17, 600, INK, back.x - x - 10);
    say(c, item.state, x, y + 17, 13, 500, tone, back.x - x - 10);
    const end = wrap(c, item.info, x, big ? 96 + s * 14 : 88, big ? 18 + s * 4 : 16, big ? 26 + s * 6 : 22, w - x - 20, INK);
    if (item.grades.length && h - end > 66) ladder(c, item, x, big ? end + 46 + s * 12 : end + 28, w - x - 16);
  } else if (frame === "flat") {
    say(c, item.name, 22, 30, 15, 600, INK, w - 44);
    wrap(c, item.brief, 20, 50, 13, 16, back.x - 32, SOFT);
  } else {
    const high = frame === "tall";
    say(c, item.name, 18, high ? 42 : 36, high ? 17 : 15, 600, INK, w - 36);
    say(c, item.state, 18, high ? 61 : 53, 13, 500, tone, w - 36);
    if (high) { c.beginPath(); c.moveTo(18, 78); c.lineTo(w + 60, 78); stroke(c, tone === AMBER ? AMBER : THREAD); }
    wrap(c, high ? item.info : item.brief, 18, high ? 106 : 74, high ? 15 : 13, high ? 21 : 16, w - 34, INK);
  }
  pill(c, back, d.backWord, true);
}

function buttons(c, p, d, bare) {
  if (!p.side) p.undos.forEach((b, i) => { if (d.items[i]) pill(c, b, d.undoWord, d.items[i].done > 0); });
  if (p.more) pill(c, p.more, bare ? "" : d.moreWord, true, true);
}

function large(c, w, h, d) {
  if (d.open) return sheet(c, "large", w, h, d);
  const p = plan("large", w, h), mid = p.from / 2;
  ground(c, w, h);
  if (p.from < 84) { // a low cell: the head in one line
    year(c, d, 18, mid + 15, 36, 120);
    say(c, facts(d), w - 20, mid + 13, 13, 500, SOFT, 180, "right");
  } else {
    year(c, d, 18, mid + 13 + p.s * 3, 50 + p.s * 18, 200);
    say(c, facts(d), 19, mid + 34 + p.s * 9, 13 + p.s * 2, 500, SOFT, 200);
  }
  goals(c, p, w, h, d);
  buttons(c, p, d);
}

function wide(c, w, h, d) {
  if (d.open) return sheet(c, "wide", w, h, d);
  const p = plan("wide", w, h);
  ground(c, w, h);
  year(c, d, 16, 54, 42, 116);
  say(c, d.metText, 18, 78, 13, 500, SOFT, 112);
  say(c, d.days ?? "–", 18, 96, 13, 500, SOFT, 112);
  goals(c, p, w, h, d);
  buttons(c, p, d);
}

function small(c, w, h, d) {
  if (d.open) return sheet(c, "small", w, h, d);
  const p = plan("small", w, h);
  ground(c, w, h);
  year(c, d, 18, 38, 28, 80);
  say(c, d.metText, w - 18, 37, 13, 500, SOFT, 50, "right");
  goals(c, p, w, h, d);
  buttons(c, p, d);
}

function tall(c, w, h, d) {
  if (d.open) return sheet(c, "tall", w, h, d);
  const p = plan("tall", w, h);
  ground(c, w, h);
  year(c, d, 18, 39, 28, 80);
  say(c, d.metText, w - 18, 26, 13, 500, SOFT, 60, "right");
  say(c, d.days ?? "–", w - 18, 42, 13, 500, SOFT, 72, "right");
  goals(c, p, w, h, d);
  buttons(c, p, d);
}

function flat(c, w, h, d) {
  if (d.open) return sheet(c, "flat", w, h, d);
  const p = plan("flat", w, h);
  ground(c, w, h);
  year(c, d, 22, 29, 18, 50);
  say(c, facts(d), w - 22, 28, 13, 500, SOFT, 150, "right");
  goals(c, p, w, h, d, true);
  buttons(c, p, d, true);
}

function places(frame, w, h, d) {
  const p = plan(frame, w, h);
  if (d.open) return [{ name: "close", index: 0, x: 10, y: 10, w: w - 20, h: h - 20 }]; // the whole sheet goes back, not the pill alone
  const rows = p.rows.map((b, index) => ({ index, ...b })).filter(b => d.items[b.index]);
  // the ring marks a step, the rest of the row explains the goal
  const out = rows.map(b => ({ name: "item", ...b, w: frame === "flat" ? b.w : 44 }));
  if (frame !== "flat") out.push(...rows.map(b => ({ name: "info", ...b, x: b.x + 46, w: b.w - 46 - (p.side ? 44 : 0) })));
  out.push(...rows.map(b => ({ name: "undo", index: b.index, ...p.undos[b.index] })));
  if (p.more) out.push({ name: "more", index: 0, ...p.more });
  return out;
}

;return { GROUND, small, wide, tall, large, flat, front, places };
  })(); })();
  // The frame that suits the cell: its width, its least and its most height. What is left of the cell shows the ground around it, which fades into GROUND.
  const FRAMES = { small: [170, 160, 200], wide: [340, 160, 200], tall: [170, 300, 400], large: [340, 300, 640], flat: [260, 96, 96] };
  return {
    GROUND: art.GROUND,
    painted(ctx, d, says, nodeFor = () => null) {
      const { width: W, height: H } = ctx, name = H < 135 && W > 1.6 * H ? 'flat' : W < (W > 1.6 * H ? 285 : 300) ? (H > 1.5 * W ? 'tall' : 'small') : H > 0.72 * W ? 'large' : 'wide';
      const [w, least, most] = FRAMES[name], k = Math.min(W / w, H / least), h = Math.round(Math.min(H / k, most)), left = (W / k - w) / 2, top = (H / k - h) / 2;
      const key = JSON.stringify({ ...d, now: undefined }), told = (place, node) => (globalThis.__place?.(place, !!node), node);
      const all = art.places(name, w, h, d), shown = Math.max(0, ...all.map(one => new Set(all.flatMap(other => (other.name === one.name ? other.index ?? [] : []))).size));
      // All sizes share state.from. Try item 0 first: a size that holds the whole list has no place to page, and shows it from there.
      if (ctx.atFirst && !(ctx.atFirst.fits = shown >= d.total && !all.some(one => /^more$/.test(one.name)))) return null;
      if (!ctx.atFirst && ctx.state?.from > 0 && widget.actions?.more) { const atFirst = {}, whole = widget.render({ ...ctx, atFirst, state: { ...ctx.state, from: 0 } }); if (atFirst.fits) return whole; }
      if (typeof says === 'function') says = says(shown);
      const sheet = (props, draw) => Painting(Modifier.size(W, H), { viewport: [W / k, H / k], ...props }, c => { c.translate(left, top); draw(c); });
      const fade = c => {
        for (let i = 0; i < 64; i++) c.restore();
        for (const [x, y, u, v, ...box] of left > 30 ? [[-8, 0, -38, 0, -left, 0, left, h], [w + 8, 0, w + 38, 0, w, 0, left, h]] : top > 30 ? [[0, -8, 0, -38, 0, -top, w, top], [0, h + 8, 0, h + 38, 0, h, w, top + 1]] : []) {
          c.fillStyle = c.createLinearGradient(x, y, u, v); c.fillStyle.addColorStop(0, 'transparent'); c.fillStyle.addColorStop(1, art.GROUND); c.fillRect(...box);
        }
      };
      return CompositionLocalProvider(LocalLayoutDirection.provides(LayoutDirection.Ltr), Box(Modifier.fillMaxSize().background(art.GROUND),
        sheet({ key, contentDescription: says }, c => { c.fillStyle = art.GROUND; c.fillRect(-left, -top, W / k, H / k); c.save(); c.fillStyle = '#000'; art[name](c, w, h, Object.defineProperty({ ...d }, 'now', { enumerable: false, get() { throw new Error('only front() reads d.now'); } })); fade(c); }),
        art.front && sheet({}, c => art.front(c, name, w, h, d)),
        all.map(({ x, y, w, h, size, ...place }) => told(place.name, nodeFor({ ...place, shown, size: size && size * k, m: Modifier.absoluteOffset((left + x) * k, (top + y) * k).size(w * k, h * k) })))));
    },
  };
})();
// LIVE PART: all below
const DAY = 86400000;
const dayAt = (year, month, day) => Date.UTC(year, month - 1, day) / DAY;
const FORMATS = new Map(), formatOf = (locale, options) => { const key = locale + JSON.stringify(options); if (!FORMATS.has(key)) FORMATS.set(key, new Intl.DateTimeFormat(locale, options)); return FORMATS.get(key); };
const dayOf = (when, zone) => {  
  if (typeof when === "string" && /^\d{4}-\d{2}-\d{2}([T ][\d:.]+)?$/.test(when)) return dayAt(+when.slice(0, 4), +when.slice(5, 7), +when.slice(8, 10));
  if (typeof when === "number" && Math.abs(when) < 1e7) return when;  
  const date = new Date(typeof when === "number" && when >= 1e9 && when < 4e9 ? when * 1000 : when ?? NaN), p = {};  
  if (isNaN(date)) return NaN;
  for (const { type, value } of formatOf("en-US", { timeZone: zone, year: "numeric", month: "numeric", day: "numeric" }).formatToParts(date)) p[type] = +value;
  return dayAt(p.year, p.month, p.day);
};
const midnights = (now, n = 3) => Array.from({ length: n }, (_, i) => { const d = new Date(now); return { at: new Date(d.getFullYear(), d.getMonth(), d.getDate() + i + 1).getTime() + 1000, state: {} }; });
// The goals of 2027. "steps" are in order, "goalAt" is the step that meets the goal: what follows is the bonus.
const NEXT = s => "Prossimo: " + s;
const GOALS = [
  { id: "corsa", name: "Corsa 10 km",
    brief: "Correre 10 km senza fermarsi. Bonus: 15 km.",
    info: "Correre 10 km senza fermarsi, a tappe: 3 km, 5 km, 7 km, 8 km. I 15 km sono il bonus.",
    place: "all'aperto", steps: ["3 km", "5 km", "7 km", "8 km", "10 km", "15 km"], goalAt: 5 },
  { id: "inglese", name: "Inglese B2",
    brief: "Certificare il B2 di inglese. Bonus: C1.",
    info: "Certificare il B2 di inglese entro fine 2027. Il C1 è il bonus.",
    steps: ["A2", "B1", "B2", "C1"], goalAt: 3 },
  { id: "patente", name: "Patente",
    brief: "Prendere la patente B.",
    info: "Prendere la patente B: prima la teoria, poi la guida.",
    steps: ["teoria", "guida"], goalAt: 2, says: ["Teoria da fare", "Guida da fare", "Raggiunto"] },
  { id: "libri", name: "Quattro libri",
    brief: "Leggere quattro libri.",
    info: "Leggere quattro libri. Ogni passo è un libro finito.",
    steps: ["1", "2", "3", "4"], goalAt: 4, says: ["0 libri su 4", "1 libro su 4", "2 libri su 4", "3 libri su 4", "Raggiunto"] },
  { id: "viaggio", name: "Viaggio in treno",
    brief: "Fare un viaggio in treno.",
    info: "Fare un viaggio di almeno una settimana, tutto in treno.",
    steps: ["partenza"], goalAt: 1, says: ["Da organizzare", "Fatto"] },
  { id: "progetto", name: "Progetto personale",
    brief: "Pubblicare un progetto personale.",
    info: "Pubblicare un progetto personale, anche piccolo, ma finito.",
    steps: ["online"], goalAt: 1, says: ["Da iniziare", "Pubblicato"] },
];

const stateOf = (g, done) => g.says ? g.says[done]
  : done >= g.steps.length ? "Bonus " + g.steps[done - 1] + " chiuso"
  : done >= g.goalAt ? "Fatto, bonus " + g.steps[done] : NEXT(g.steps[done]);

const doneOf = (ctx, g) => ctx.state.done[g.id] ?? 0;
const metOf = ctx => GOALS.filter(g => doneOf(ctx, g) >= g.goalAt).length;

function daysLeft(ctx) {
  const n = dayAt(2027, 12, 31) - dayOf(ctx.now, ctx.timeZone);
  return n > 1 ? n + " giorni" : n === 1 ? "1 giorno" : n === 0 ? "Ultimo giorno" : "Anno concluso";
}

const view = ctx => {
  const all = GOALS.map((g, i) => {
    const done = doneOf(ctx, g);
    return { n: i + 1, id: g.id, name: g.name, place: g.place, steps: g.steps.length, goalAt: g.goalAt, done, state: stateOf(g, done), can: done < g.steps.length };
  });
  const met = metOf(ctx), g = GOALS.find(x => x.id === ctx.state.open);
  // the goal whose explanation is open. Only grades are worth showing one by one
  const open = g ? { ...all[GOALS.indexOf(g)], brief: g.brief, info: g.info, grades: g.says ? [] : g.steps } : null;
  return {
    open, backWord: "Indietro",
    year: "2027", undoWord: "Annulla", moreWord: "Altri", total: all.length,
    // the large size holds all six, so it always starts from the first
    items: ctx.size === "large" ? all : all.slice(ctx.state.from), all,
    met, metText: met + " di " + all.length, days: daysLeft(ctx),
  };
};

widget = {
  initialState: { done: {}, log: [], from: 0, open: null },
  refreshMinutes: 720,
  timeline(ctx) { return midnights(ctx.now); },
  leftOut: { large: ["more"] },
  actions: {
    step(ctx, a) {
      const g = GOALS.find(x => x.id === a.id), done = doneOf(ctx, g);
      if (done >= g.steps.length) return;
      ctx.state.done = { ...ctx.state.done, [g.id]: done + 1 };
      ctx.state.log = [...ctx.state.log, { id: g.id, day: dayOf(ctx.now, ctx.timeZone) }];
    },
    info(ctx, a) { ctx.state.open = a.id; },
    // an action of its own: going back must not hang on an empty argument
    close(ctx) { ctx.state.open = ""; },
    // takes back the last step of one goal, and leaves the others alone
    undo(ctx, a) {
      const done = ctx.state.done[a.id] ?? 0;
      if (!done) return;
      ctx.state.done = { ...ctx.state.done, [a.id]: done - 1 };
      const last = ctx.state.log.map(x => x.id).lastIndexOf(a.id);
      ctx.state.log = ctx.state.log.filter((_, i) => i !== last);
    },
    more(ctx, a) {
      const next = ctx.state.from + a.by;
      ctx.state.from = next < GOALS.length ? next : 0;
    },
  },
  lockScreen: {
    circular: ctx => Box(Modifier.fillMaxSize().padding(4).semantics({ contentDescription: "Obiettivi 2027, " + metOf(ctx) + " di " + GOALS.length }), { contentAlignment: Alignment.Center },
      CircularProgressIndicator(Modifier.fillMaxSize(), { progress: metOf(ctx) / GOALS.length, color: Color.White, trackColor: Color(0x40FFFFFF) }),
      Column(Modifier.padding(12), { horizontalAlignment: Alignment.CenterHorizontally },
        Text("2027", { fontSize: 11, lineHeight: 12, letterSpacing: 0, maxLines: 1 }),
        Text(metOf(ctx) + "/" + GOALS.length, { fontSize: 15, fontWeight: 700, lineHeight: 16, letterSpacing: 0, maxLines: 1 }))),
    rectangular: ctx => Column(Modifier.fillMaxSize().padding({ horizontal: 16 }), { verticalArrangement: Arrangement.Center },
      Text("2027, " + metOf(ctx) + " di " + GOALS.length, { fontSize: 12, letterSpacing: 0, maxLines: 1 }),
      Text(daysLeft(ctx).replace("Anno concluso", "Concluso").replace("Ultimo giorno", "Oggi finisce"), { fontSize: ctx.width < 150 ? 14 : 17, fontWeight: 700, letterSpacing: 0, maxLines: 1 })),
  },
  render(ctx) {
    const d = view(ctx);
    const says = shown => d.open ? d.open.name + ", " + d.open.state + ". " + d.open.info : "Obiettivi 2027: " + d.metText + " raggiunti, " + d.days + ". Passi fatti: " + d.all.reduce((sum, i) => sum + i.done, 0)
      + ". Mostra da " + d.items[0].n + " a " + d.items[Math.min(shown ?? d.items.length, d.items.length) - 1].n + ".";
    return painted(ctx, d, says, ({ name, index, m, shown }) => {
      if (name === "item") {
        const i = d.items[index];
        return Box(m.clickable(action("step", { id: i.id }), { enabled: i.can }).semantics({ contentDescription: i.n + ", " + [i.name, i.place, i.state].filter(Boolean).join(", ") + (i.can ? ". Segna un passo" : "") }));
      }
      if (name === "close") return Box(m.clickable(action("close")).semantics({ contentDescription: "Torna agli obiettivi" }));
      if (name === "info") return Box(m.clickable(action("info", { id: d.items[index].id })).semantics({ contentDescription: "Spiegazione di " + d.items[index].name }));
      if (name === "undo") return Box(m.clickable(action("undo", { id: d.items[index].id }), { enabled: d.items[index].done > 0 }).semantics({ contentDescription: "Annulla l'ultimo passo di " + d.items[index].name }));
      if (name === "more") return Box(m.clickable(action("more", { by: shown })).semantics({ contentDescription: "Altri obiettivi" }));
      return null;
    });
  },
};
