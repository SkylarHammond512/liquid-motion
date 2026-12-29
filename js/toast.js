// The message bar at the bottom, with an optional Undo button.

import { byId } from './util.js';

const bar = byId('toast');
const message = byId('toast-text');
const undoButton = byId('toast-undo');
let undo = null;
let hideTimer;

export function showToast(text, onUndo = null) {
  // An open dialog covers the page, so the bar has to move inside it to be seen.
  (document.querySelector('dialog[open]') || document.body).append(bar);
  message.textContent = text;
  undo = onUndo;
  undoButton.hidden = !onUndo;
  bar.hidden = false;
  clearTimeout(hideTimer);
  hideTimer = setTimeout(hideToast, onUndo ? 9000 : 7000);
}

export function hideToast() {
  bar.hidden = true;
}

undoButton.onclick = () => {
  const action = undo;
  undo = null;
  hideToast();
  if (action) showToast(action() || 'Undone.');
};
