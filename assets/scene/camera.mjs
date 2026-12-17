// Independent geometry for unrotated world-space frames; no Prezi code.
const finite = (value, name) => {
  if (!Number.isFinite(value)) throw new TypeError(`${name} must be finite`);
  return value;
};
const positive = (value, name) => {
  finite(value, name);
  if (value <= 0) throw new RangeError(`${name} must be positive`);
  return value;
};
function viewportSize(viewport) {
  return { width: positive(viewport.width, 'viewport.width'),
    height: positive(viewport.height, 'viewport.height') };
}
function validCamera(camera) {
  finite(camera.cx, 'cx'); finite(camera.cy, 'cy'); positive(camera.scale, 'scale');
}
export function fitFrame(frame, viewport, padding = 24) {
  const {width, height} = viewportSize(viewport);
  finite(padding, 'padding');
  if (padding < 0 || 2 * padding >= Math.min(width, height))
    throw new RangeError('padding leaves no usable viewport');
  finite(frame.x, 'frame.x'); finite(frame.y, 'frame.y');
  positive(frame.width, 'frame.width'); positive(frame.height, 'frame.height');
  return {cx: frame.x + frame.width / 2, cy: frame.y + frame.height / 2,
    scale: Math.min((width - 2 * padding) / frame.width,
      (height - 2 * padding) / frame.height)};
}
export function worldToScreen(point, camera, viewport) {
  validCamera(camera); const {width, height} = viewportSize(viewport);
  finite(point.x, 'point.x'); finite(point.y, 'point.y');
  return {x: (point.x - camera.cx) * camera.scale + width / 2,
    y: (point.y - camera.cy) * camera.scale + height / 2};
}
export function screenToWorld(point, camera, viewport) {
  validCamera(camera); const {width, height} = viewportSize(viewport);
  finite(point.x, 'point.x'); finite(point.y, 'point.y');
  return {x: (point.x - width / 2) / camera.scale + camera.cx,
    y: (point.y - height / 2) / camera.scale + camera.cy};
}
export function interpolateCamera(from, to, progress) {
  validCamera(from); validCamera(to); finite(progress, 'progress');
  const t = Math.max(0, Math.min(1, progress));
  if (t === 0) return {...from};
  if (t === 1) return {...to};
  const eased = t * t * (3 - 2 * t);
  return {cx: from.cx + (to.cx - from.cx) * eased,
    cy: from.cy + (to.cy - from.cy) * eased,
    scale: Math.exp(Math.log(from.scale) +
      (Math.log(to.scale) - Math.log(from.scale)) * eased)};
}
export function zoomAt(camera, anchor, nextScale, viewport) {
  const world = screenToWorld(anchor, camera, viewport);
  positive(nextScale, 'nextScale'); const {width, height} = viewportSize(viewport);
  return {cx: world.x - (anchor.x - width / 2) / nextScale,
    cy: world.y - (anchor.y - height / 2) / nextScale, scale: nextScale};
}
