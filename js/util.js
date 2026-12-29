// Small helpers shared by the other files.

export const byId = (id) => document.getElementById(id);

// Creates an element. Text is always set as text, never as HTML.
export function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text != null) node.textContent = text;
  return node;
}

// Reads a number and keeps it between min and max. Falls back when it isn't a number.
export function clampNumber(value, fallback, min, max) {
  const number = Number(value);
  return Number.isFinite(number) ? Math.min(max, Math.max(min, number)) : fallback;
}

// 75.2 -> "1:16"
export function minutesAndSeconds(seconds) {
  const whole = Math.max(0, Math.ceil(seconds));
  return Math.floor(whole / 60) + ':' + String(whole % 60).padStart(2, '0');
}

export const capitalize = (text) => text && text[0].toUpperCase() + text.slice(1);
