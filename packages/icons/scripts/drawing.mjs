// From a drawing in source/ to the SVG the package ships, and the rules a drawing keeps.
// A source holds geometry only: the stroke, the caps and the tint are added here, from
// icons.yaml at the repository root. README.md describes the format.
import { existsSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const GEOMETRY = {
  path: ["d"],
  circle: ["cx", "cy", "r"],
  ellipse: ["cx", "cy", "rx", "ry"],
  rect: ["x", "y", "width", "height", "rx", "ry"],
  line: ["x1", "y1", "x2", "y2"],
  polyline: ["points"],
  polygon: ["points"],
};
// `silhouette-missing` and `angle` are checked below. The rest record a choice a reviewer should know of.
const WAIVERS = ["silhouette-missing", "angle", "radius", "gap", "off-grid", "detail-budget", "heavy", "small"];

/** The values in icons.yaml that decide how an icon is built and checked. */
export function readStyle(yaml) {
  const value = (key) => {
    const found = new RegExp(`^ {2}${key}: *(.+?) *$`, "m").exec(yaml)?.[1];
    if (found === undefined) throw new Error(`icons.yaml has no dna.${key}`);
    return found;
  };
  const number = (key, text = value(key)) => {
    const parsed = Number(text);
    if (text === undefined || !Number.isFinite(parsed)) throw new Error(`icons.yaml: ${key} is not a number`);
    return parsed;
  };
  const corners = value("corners");
  const radius = (size) => number(`corners.radius.${size}`, new RegExp(`\\b${size}: *([\\d.]+)`).exec(corners)?.[1]);
  return {
    stroke: number("stroke"),
    grid: number("grid"),
    padding: number("padding"),
    caps: value("caps"),
    joins: value("joins"),
    duotoneOpacity: number("duotoneOpacity"),
    angles: JSON.parse(value("angles")),
    radii: [radius("large"), radius("small")],
  };
}

const attributesOf = (text) => Object.fromEntries([...text.matchAll(/([\w:-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));

/** A source file's root attributes and its elements, in order. Throws on anything but a flat list of shapes. */
export function parseDrawing(svg) {
  const file = /^\s*<svg\b([^>]*)>([\s\S]*)<\/svg>\s*$/.exec(svg);
  if (!file) throw new Error("not one <svg> element");
  const elements = [...file[2].matchAll(/<([a-z]+)\b([^<>]*)\/>/g)].map((m) => ({
    tag: m[1],
    attrs: attributesOf(m[2]),
  }));
  const rest = file[2].replace(/<[a-z]+\b[^<>]*\/>/g, "").trim();
  if (rest) throw new Error(`only self-closed shapes go inside <svg>, not ${JSON.stringify(rest.slice(0, 40))}`);
  return { root: attributesOf(file[1]), elements };
}

/** The finished SVG: the tinted body underneath, then the lines, then the lines inside the body. */
export function compileDrawing({ root, elements }, style) {
  const draw = (role) =>
    elements
      .filter((element) => element.attrs["data-role"] === role)
      .map(({ tag, attrs }) => {
        const geometry = Object.entries(attrs).filter(([key]) => key !== "data-role");
        return `<${tag}${geometry.map(([key, value]) => ` ${key}="${value}"`).join("")}/>`;
      })
      .join("");
  const body = draw("silhouette");
  // A filled icon is solid and keeps its stroke, so it is as large as its outlined neighbours.
  const paint = root["data-style"] === "filled" ? "" : ` stroke="none" opacity="${style.duotoneOpacity}"`;
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${style.grid}" height="${style.grid}"`,
    ` viewBox="0 0 ${style.grid} ${style.grid}" fill="none" stroke="currentColor" stroke-width="${style.stroke}"`,
    ` stroke-linecap="${style.caps}" stroke-linejoin="${style.joins}">`,
    body && `<g fill="currentColor"${paint}>${body}</g>`,
    draw(undefined),
    draw("detail"),
    "</svg>\n",
  ].join("");
}

/** Points along an SVG arc, from its endpoint form (SVG 2, appendix B.2.4). */
function arcPoints([x1, y1], [rx, ry, rotation, large, sweep, x2, y2]) {
  if (!rx || !ry || (x1 === x2 && y1 === y2)) return [[x2, y2]];
  const phi = (rotation * Math.PI) / 180;
  const [cos, sin] = [Math.cos(phi), Math.sin(phi)];
  const [dx, dy] = [(x1 - x2) / 2, (y1 - y2) / 2];
  const [px, py] = [cos * dx + sin * dy, cos * dy - sin * dx];
  const scale = Math.max(1, Math.sqrt((px / rx) ** 2 + (py / ry) ** 2));
  const [a, b] = [Math.abs(rx) * scale, Math.abs(ry) * scale];
  const under = (a * a * b * b - a * a * py * py - b * b * px * px) / (a * a * py * py + b * b * px * px);
  const k = (large === sweep ? -1 : 1) * Math.sqrt(Math.max(0, under));
  const [qx, qy] = [(k * a * py) / b, (-k * b * px) / a];
  const start = Math.atan2((py - qy) / b, (px - qx) / a);
  let turn = Math.atan2((-py - qy) / b, (-px - qx) / a) - start;
  if (sweep && turn < 0) turn += 2 * Math.PI;
  if (!sweep && turn > 0) turn -= 2 * Math.PI;
  return Array.from({ length: 32 }, (_, i) => {
    const t = start + (turn * (i + 1)) / 32;
    const [ex, ey] = [a * Math.cos(t) + qx, b * Math.sin(t) + qy];
    return [cos * ex - sin * ey + (x1 + x2) / 2, sin * ex + cos * ey + (y1 + y2) / 2];
  });
}

function bezierPoints(controls) {
  return Array.from({ length: 32 }, (_, i) => {
    const t = (i + 1) / 32;
    let points = controls;
    while (points.length > 1)
      points = points.slice(1).map(([x, y], j) => [points[j][0] * (1 - t) + x * t, points[j][1] * (1 - t) + y * t]);
    return points[0];
  });
}

const ARGUMENTS = { M: 2, L: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, T: 2, A: 7, Z: 0 };
const NUMBER = /^[\s,]*([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)/i;
const FLAG = /^[\s,]*([01])/;

/** The points a path passes through, its straight lines, and whether every subpath is closed. */
export function tracePath(d) {
  const points = [];
  const lines = [];
  let [at, start, control] = [[0, 0], [0, 0], null];
  let [command, rest, open, closed] = ["", d.trim(), false, true];
  const lineTo = (to) => {
    lines.push([at, to]);
    points.push(to);
  };
  while (rest) {
    const letter = /^[\s,]*([a-z])/i.exec(rest);
    if (letter) {
      command = letter[1];
      rest = rest.slice(letter[0].length);
    } else if (!command || /z/i.test(command)) throw new Error(`cannot read the path at "${rest.slice(0, 20)}"`);
    const kind = command.toUpperCase();
    if (!(kind in ARGUMENTS)) throw new Error(`"${command}" is not a path command`);
    const args = [];
    while (args.length < ARGUMENTS[kind]) {
      const isFlag = kind === "A" && (args.length === 3 || args.length === 4);
      const next = (isFlag ? FLAG : NUMBER).exec(rest);
      if (!next) throw new Error(`"${command}" is short of numbers at "${rest.slice(0, 20)}"`);
      args.push(Number(next[1]));
      rest = rest.slice(next[0].length);
    }
    const from = command === kind ? [0, 0] : at;
    const pairs = [];
    if (!"HVAZ".includes(kind))
      for (let i = 0; i < args.length; i += 2) pairs.push([args[i] + from[0], args[i + 1] + from[1]]);
    let to = pairs.at(-1);
    let nextControl = null;
    if (kind === "M") {
      if (open) closed = false;
      start = to;
      open = true;
      points.push(to);
      command = command === "M" ? "L" : "l"; // more pairs after a move are lines
    } else if (kind === "Z") {
      to = start;
      lineTo(to);
      open = false;
    } else if (kind === "L" || kind === "H" || kind === "V") {
      if (kind === "H") to = [args[0] + from[0], at[1]];
      if (kind === "V") to = [at[0], args[0] + from[1]];
      lineTo(to);
    } else if (kind === "A") {
      to = [args[5] + from[0], args[6] + from[1]];
      points.push(...arcPoints(at, [...args.slice(0, 5), ...to]));
    } else {
      const family = "CS".includes(kind) ? "C" : "Q";
      const mirrored = control?.family === family ? [2 * at[0] - control.at[0], 2 * at[1] - control.at[1]] : at;
      const curve = "ST".includes(kind) ? [at, mirrored, ...pairs] : [at, ...pairs];
      points.push(...bezierPoints(curve));
      nextControl = { family, at: curve.at(-2) };
    }
    control = nextControl;
    at = to;
  }
  return { points, lines, closed: closed && !open };
}

function trace({ tag, attrs }) {
  const n = (key) => Number(attrs[key] ?? 0);
  if (tag === "path") return tracePath(attrs.d ?? "");
  if (tag === "line") return tracePath(`M${n("x1")} ${n("y1")}L${n("x2")} ${n("y2")}`);
  if (tag === "polyline") return tracePath(`M${attrs.points}`);
  if (tag === "polygon") return tracePath(`M${attrs.points}Z`);
  const [rx, ry] = tag === "circle" ? [n("r"), n("r")] : [n("rx"), n("ry")];
  const corners =
    tag === "rect"
      ? [
          [n("x"), n("y")],
          [n("x") + n("width"), n("y") + n("height")],
        ]
      : [
          [n("cx") - rx, n("cy") - ry],
          [n("cx") + rx, n("cy") + ry],
        ];
  return { points: corners, lines: [], closed: true };
}

/** What breaks the set's rules in one drawing, as sentences. Empty when it is fine. */
export function lintDrawing(name, { root, elements }, style) {
  const problems = [];
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name)) problems.push("the file name is not kebab-case");
  if (root.viewBox !== `0 0 ${style.grid} ${style.grid}`)
    problems.push(`the viewBox is not 0 0 ${style.grid} ${style.grid}`);
  for (const [key, value] of Object.entries(root)) {
    if (["xmlns", "viewBox", "data-aliases"].includes(key)) continue;
    const waiver = key.startsWith("data-waive-") ? key.slice("data-waive-".length) : undefined;
    if (waiver !== undefined) {
      if (!WAIVERS.includes(waiver)) problems.push(`${key} waives no rule. Rules: ${WAIVERS.join(", ")}`);
      if (value.trim().length < 12) problems.push(`${key} needs a reason`);
    } else if (key !== "data-style") problems.push(`<svg> sets ${key}; a source holds geometry only`);
    else if (value !== "filled") problems.push(`data-style is "${value}"; the only other style is "filled"`);
  }
  const waived = (rule) => root[`data-waive-${rule}`] !== undefined;
  const roles = elements.map((element) => element.attrs["data-role"]);
  if (!elements.length) problems.push("nothing is drawn");
  else if (!roles.includes("silhouette") && !waived("silhouette-missing"))
    problems.push('no element has data-role="silhouette", so nothing is tinted (waive: silhouette-missing)');
  if (root["data-style"] === "filled" && roles.includes("detail"))
    problems.push("a filled icon cannot have details: they would vanish in the fill");

  elements.forEach((element, i) => {
    const where = `<${element.tag}> ${i + 1}`;
    const allowed = GEOMETRY[element.tag];
    if (!allowed) return problems.push(`${where} is not a shape. Shapes: ${Object.keys(GEOMETRY).join(", ")}`);
    for (const key of Object.keys(element.attrs))
      if (key !== "data-role" && !allowed.includes(key))
        problems.push(`${where} sets ${key}; a source holds geometry only`);
    const role = element.attrs["data-role"];
    if (![undefined, "silhouette", "detail"].includes(role))
      problems.push(`${where} has the unknown data-role "${role}"`);
    let shape;
    try {
      shape = trace(element);
    } catch (error) {
      return problems.push(`${where}: ${error.message}`);
    }
    if (role === "silhouette") {
      if (!shape.closed) problems.push(`${where} is a silhouette but not closed; end it with Z`);
      return;
    }
    const all = shape.points.flat();
    const edge = Math.min(...all, ...all.map((value) => style.grid - value)) - style.stroke / 2;
    if (!(edge >= style.padding - 0.01))
      problems.push(`${where} comes within ${edge.toFixed(2)} of the edge; the padding is ${style.padding}`);
    if (element.tag === "rect" && !waived("radius") && !style.radii.includes(Number(element.attrs.rx ?? 0)))
      problems.push(
        `${where} has rx ${element.attrs.rx ?? 0}; the corners are ${style.radii.join(" or ")} (waive: radius)`,
      );
    if (waived("angle")) return;
    for (const [[x1, y1], [x2, y2]] of shape.lines) {
      if (Math.hypot(x2 - x1, y2 - y1) < 2) continue; // too short for its angle to show
      const angle = (Math.atan2(Math.abs(y2 - y1), Math.abs(x2 - x1)) * 180) / Math.PI;
      if (style.angles.some((allowedAngle) => Math.abs(allowedAngle - angle) < 1.2)) continue;
      problems.push(
        `${where} has a line at ${angle.toFixed(0)}°; the angles are ${style.angles.join(", ")} (waive: angle)`,
      );
      break;
    }
  });
  return problems;
}

const drawingsIn = (dir) =>
  existsSync(dir)
    ? readdirSync(dir)
        .filter((file) => file.endsWith(".svg"))
        .map((file) => file.slice(0, -4))
        .sort()
    : [];

/** Every icon's finished SVG by file name, from `<dir>/source`. Throws with every problem if a drawing breaks a rule. */
export function compileAll(dir, style) {
  const files = {};
  const problems = [];
  for (const name of drawingsIn(join(dir, "source"))) {
    try {
      const drawing = parseDrawing(readFileSync(join(dir, "source", `${name}.svg`), "utf8"));
      problems.push(...lintDrawing(name, drawing, style).map((problem) => `${name}: ${problem}`));
      files[`${name}.svg`] = compileDrawing(drawing, style);
    } catch (error) {
      problems.push(`${name}: ${error.message}`);
    }
  }
  if (!Object.keys(files).length && !problems.length) problems.push(`no drawings in ${join(dir, "source")}`);
  if (problems.length) throw new Error(problems.join("\n"));
  return files;
}

/** The SVG files in `dir` that differ from the drawings: changed, missing, or left from a removed drawing. */
export function staleFiles(dir, files) {
  const current = drawingsIn(dir).map((name) => `${name}.svg`);
  const changed = Object.keys(files).filter(
    (file) => !current.includes(file) || readFileSync(join(dir, file), "utf8") !== files[file],
  );
  return [...changed, ...current.filter((file) => !(file in files))].sort();
}

/** Brings the SVG files in `dir` in line with the drawings, and returns the names it touched. */
export function writeAll(dir, files) {
  const stale = staleFiles(dir, files);
  for (const file of stale) {
    if (file in files) writeFileSync(join(dir, file), files[file]);
    else rmSync(join(dir, file));
  }
  return stale;
}
