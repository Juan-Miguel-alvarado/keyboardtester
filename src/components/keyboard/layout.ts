export type KeyDef = {
  /** Matches KeyboardEvent.code */
  code: string;
  /** Visible label */
  label: string;
  /** Optional secondary label (shifted symbol) */
  sub?: string;
  /** Relative width in key units (1u = standard key) */
  w?: number;
  /** Visual accent for special keys */
  accent?: boolean;
};

export type KeyRow = KeyDef[];

/** Full TKL-style ANSI layout, grouped into clusters. */
export const FUNCTION_ROW: KeyRow = [
  { code: "Escape", label: "Esc", accent: true },
  { code: "F1", label: "F1" },
  { code: "F2", label: "F2" },
  { code: "F3", label: "F3" },
  { code: "F4", label: "F4" },
  { code: "F5", label: "F5" },
  { code: "F6", label: "F6" },
  { code: "F7", label: "F7" },
  { code: "F8", label: "F8" },
  { code: "F9", label: "F9" },
  { code: "F10", label: "F10" },
  { code: "F11", label: "F11" },
  { code: "F12", label: "F12" },
];

export const MAIN_ROWS: KeyRow[] = [
  [
    { code: "Backquote", label: "`", sub: "~" },
    { code: "Digit1", label: "1", sub: "!" },
    { code: "Digit2", label: "2", sub: "@" },
    { code: "Digit3", label: "3", sub: "#" },
    { code: "Digit4", label: "4", sub: "$" },
    { code: "Digit5", label: "5", sub: "%" },
    { code: "Digit6", label: "6", sub: "^" },
    { code: "Digit7", label: "7", sub: "&" },
    { code: "Digit8", label: "8", sub: "*" },
    { code: "Digit9", label: "9", sub: "(" },
    { code: "Digit0", label: "0", sub: ")" },
    { code: "Minus", label: "-", sub: "_" },
    { code: "Equal", label: "=", sub: "+" },
    { code: "Backspace", label: "Backspace", w: 2, accent: true },
  ],
  [
    { code: "Tab", label: "Tab", w: 1.5, accent: true },
    { code: "KeyQ", label: "Q" },
    { code: "KeyW", label: "W" },
    { code: "KeyE", label: "E" },
    { code: "KeyR", label: "R" },
    { code: "KeyT", label: "T" },
    { code: "KeyY", label: "Y" },
    { code: "KeyU", label: "U" },
    { code: "KeyI", label: "I" },
    { code: "KeyO", label: "O" },
    { code: "KeyP", label: "P" },
    { code: "BracketLeft", label: "[", sub: "{" },
    { code: "BracketRight", label: "]", sub: "}" },
    { code: "Backslash", label: "\\", sub: "|", w: 1.5 },
  ],
  [
    { code: "CapsLock", label: "Caps", w: 1.75, accent: true },
    { code: "KeyA", label: "A" },
    { code: "KeyS", label: "S" },
    { code: "KeyD", label: "D" },
    { code: "KeyF", label: "F" },
    { code: "KeyG", label: "G" },
    { code: "KeyH", label: "H" },
    { code: "KeyJ", label: "J" },
    { code: "KeyK", label: "K" },
    { code: "KeyL", label: "L" },
    { code: "Semicolon", label: ";", sub: ":" },
    { code: "Quote", label: "'", sub: '"' },
    { code: "Enter", label: "Enter", w: 2.25, accent: true },
  ],
  [
    { code: "ShiftLeft", label: "Shift", w: 2.25, accent: true },
    { code: "KeyZ", label: "Z" },
    { code: "KeyX", label: "X" },
    { code: "KeyC", label: "C" },
    { code: "KeyV", label: "V" },
    { code: "KeyB", label: "B" },
    { code: "KeyN", label: "N" },
    { code: "KeyM", label: "M" },
    { code: "Comma", label: ",", sub: "<" },
    { code: "Period", label: ".", sub: ">" },
    { code: "Slash", label: "/", sub: "?" },
    { code: "ShiftRight", label: "Shift", w: 2.75, accent: true },
  ],
  [
    { code: "ControlLeft", label: "Ctrl", w: 1.25, accent: true },
    { code: "MetaLeft", label: "Win", w: 1.25, accent: true },
    { code: "AltLeft", label: "Alt", w: 1.25, accent: true },
    { code: "Space", label: "", w: 6.25 },
    { code: "AltRight", label: "Alt", w: 1.25, accent: true },
    { code: "MetaRight", label: "Win", w: 1.25, accent: true },
    { code: "ContextMenu", label: "Menu", w: 1.25, accent: true },
    { code: "ControlRight", label: "Ctrl", w: 1.25, accent: true },
  ],
];

export const ARROW_CLUSTER: KeyRow[] = [
  [{ code: "ArrowUp", label: "↑" }],
  [
    { code: "ArrowLeft", label: "←" },
    { code: "ArrowDown", label: "↓" },
    { code: "ArrowRight", label: "→" },
  ],
];

/** Total number of distinct keys in the rendered layout. */
export const TOTAL_KEYS =
  FUNCTION_ROW.length +
  MAIN_ROWS.reduce((sum, row) => sum + row.length, 0) +
  ARROW_CLUSTER.reduce((sum, row) => sum + row.length, 0);
