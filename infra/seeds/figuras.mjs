// Validador de figuras de clase (cambio clase-1-amena): lo usan seeds.test.mjs y el importador de CP2.
// Lista de lo permitido (no de lo prohibido): solo formas, texto y estilo; nada de enlaces, scripts ni animación.
const ELEMENTS = new Set(['svg', 'title', 'g', 'rect', 'ellipse', 'circle', 'line', 'polygon', 'path', 'text']);
const ATTRIBUTES = new Set(['xmlns', 'viewBox', 'role', 'font-family', 'font-size', 'font-weight', 'fill', 'stroke', 'stroke-width',
  'x', 'y', 'x1', 'y1', 'x2', 'y2', 'width', 'height', 'rx', 'ry', 'cx', 'cy', 'r', 'points', 'd', 'text-anchor']);
export const SVG_NS = 'http://www.w3.org/2000/svg';

/** Problemas de un SVG: XML bien formado con una sola raíz <svg xmlns> que cierra el archivo, solo
 * elementos y atributos permitidos, valores entre comillas y texto sin `<` ni `&` sueltos. */
export function svgProblems(svg) {
  const src = svg.trim();
  const problems = [];
  const stack = [];
  let closedRoot = false;
  let last = 0;
  for (const m of src.matchAll(/<[^<>]*>/g)) {
    const text = src.slice(last, m.index);
    last = m.index + m[0].length;
    if (/[<>]|&(?!(amp|lt|gt|quot|apos|#\d+);)/.test(text)) problems.push('texto con < o & sin escapar');
    if (closedRoot) { problems.push('contenido después de </svg>'); break; }
    const tag = /^<(\/?)([a-zA-Z]+)((?:\s+[a-zA-Z][a-zA-Z0-9-]*="[^"<&]*")*)\s*(\/?)>$/.exec(m[0]);
    if (!tag) { problems.push(`etiqueta no permitida: ${m[0].slice(0, 40)}`); continue; }
    const [, close, name, attrs, self] = tag;
    if (!ELEMENTS.has(name)) problems.push(`elemento no permitido: ${name}`);
    for (const [, attr] of attrs.matchAll(/([a-zA-Z][a-zA-Z0-9-]*)="/g)) if (!ATTRIBUTES.has(attr)) problems.push(`atributo no permitido: ${attr}`);
    if (/url\(|@import|javascript:|expression\(/i.test(attrs)) problems.push('valor con url(), @import o javascript:');
    if (stack.length === 0 && !close && (name !== 'svg' || last !== m[0].length)) problems.push('la raíz debe ser <svg> al inicio');
    if (name === 'svg' && !close && !attrs.includes(`xmlns="${SVG_NS}"`)) problems.push('falta xmlns de SVG');
    if (name === 'svg' && !close && !/\sviewBox="/.test(attrs)) problems.push('falta viewBox');
    if (close) { if (stack.pop() !== name) problems.push(`cierre inesperado: ${name}`); }
    else if (!self) stack.push(name);
    if (stack.length === 0) closedRoot = true;
  }
  if (src.slice(last).trim() || stack.length || !closedRoot) problems.push('XML mal formado o sin cerrar');
  if (!/<title>[^<]+<\/title>/.test(src)) problems.push('falta title');
  return problems;
}

/** Problemas de las figuras citadas en un texto; read(path) devuelve el SVG o null. */
export function figureProblems(text, read) {
  const problems = [];
  const cited = [...text.matchAll(/!\[([^\]]*)\]\(([^)]*)\)/g)];
  for (const [, alt, path] of cited) {
    if (!/^figuras\/clase-\d{2}-[a-z0-9-]+\.svg$/.test(path)) { problems.push(`${path}: ruta`); continue; }
    if (!alt.trim()) problems.push(`${path}: sin texto alternativo`);
    const svg = read(path);
    if (svg === null) { problems.push(`${path}: no existe`); continue; }
    for (const p of svgProblems(svg)) problems.push(`${path}: ${p}`);
  }
  return { cited: cited.map((m) => m[2]), problems };
}
