import { mix, type Hex, type Variant } from '../palette.ts';

export const filename = ({ scheme, contrast }: Variant): string =>
  `theme-gruvbox-${scheme}-${contrast}.css`;

const steps = [1, 2, 3, 4, 5, 6, 7];
const alphas = [10, 20, 30, 40, 50, 60, 70, 80, 90];
const alpha = (color: Hex, percent: number): string =>
  color + Math.round(percent * 2.55).toString(16).padStart(2, '0');

export function render({ scheme, colors: c }: Variant): string {
  const { bg, fg1: fg } = c;
  const primary = c.aqua2;
  const isDark = scheme === 'dark';

  const ui: Record<string, string> = {
    primary,
    'primary-contrast': bg,
    ...Object.fromEntries(steps.map((i) => [`primary-dark-${i}`, mix(primary, c.fg0, i * 0.11)])),
    ...Object.fromEntries(steps.map((i) => [`primary-light-${i}`, mix(primary, bg, i * 0.11)])),
    ...Object.fromEntries(alphas.map((i) => [`primary-alpha-${i}`, alpha(primary, i)])),
    'primary-hover': 'var(--color-primary-dark-1)',
    'primary-active': 'var(--color-primary-dark-2)',
    secondary: c.bg2,
    'secondary-dark-1': c.bg3,
    'secondary-dark-2': c.bg3,
    'secondary-dark-3': c.bg4,
    'secondary-dark-4': c.bg4,
    'secondary-light-1': c.bg1,
    'secondary-light-2': mix(bg, c.bg1, 0.6),
    'secondary-light-3': mix(bg, c.bg1, 0.4),
    'secondary-light-4': mix(bg, c.bg1, 0.2),
    ...Object.fromEntries(alphas.map((i) => [`secondary-alpha-${i}`, alpha(c.bg2, i)])),
    'secondary-bg': c.bg1,
    'secondary-hover': c.bg3,
    'secondary-active': c.bg4,
    red: c.red2,
    green: c.green2,
    yellow: c.yellow2,
    blue: c.blue2,
    purple: c.purple2,
    teal: c.aqua2,
    orange: c.orange2,
    pink: c.purple2,
    violet: c.purple1,
    olive: c.green1,
    brown: c.orange1,
    grey: c.grey,
    gold: c.yellow1,
    black: isDark ? c.bgHard : c.fg0,
    white: isDark ? c.fg0 : c.bgHard,
    body: bg,
    text: fg,
    'text-dark': c.fg0,
    'text-light': c.fg2,
    'text-light-1': c.fg3,
    'text-light-2': c.fg4,
    'text-light-3': c.grey,
    'box-header': c.bg1,
    'box-body': mix(bg, c.bg1, 0.4),
    'box-body-highlight': c.bg1,
    footer: bg,
    timeline: c.bg2,
    'input-text': fg,
    'input-background': mix(bg, c.bg1, 0.3),
    'input-toggle-background': c.bg2,
    'input-border': c.bg2,
    'input-border-hover': c.bg3,
    'header-wrapper': bg,
    light: `${c.bg1}80`,
    'light-mimic-enabled': c.bg1,
    'light-border': c.bg2,
    hover: c.bg1,
    active: c.bg2,
    menu: c.bg1,
    card: c.bg1,
    'markup-table-row': `${c.bg1}60`,
    'markup-code-block': c.bg1,
    button: c.bg1,
    'code-bg': bg,
    shadow: isDark ? '#0000006b' : '#0000002e',
    'secondary-nav-bg': bg,
    'nav-bg': bg,
    'nav-hover-bg': c.bg1,
    'label-text': fg,
    'label-bg': `${c.bg2}80`,
    'label-hover-bg': c.bg2,
    'label-active-bg': c.bg3,
    accent: c.aqua1,
    'small-accent': `${c.aqua1}40`,
    'active-line': `${c.yellow2}30`,
    'highlight-fg': c.yellow2,
    'highlight-bg': `${c.yellow2}30`,
    caret: fg,
    'reaction-bg': c.bg1,
    'reaction-hover-bg': c.bg2,
    'reaction-active-bg': `${c.aqua1}40`,
    'tooltip-bg': c.bgHard,
    'tooltip-text': fg,
    'console-bg': c.bgHard,
    'console-fg': fg,
    'console-fg-subtle': c.fg4,
    'console-border': c.bg2,
    'console-hover-bg': c.bg1,
    'console-active-bg': c.bg2,
    'console-menu-bg': c.bg1,
    'console-menu-border': c.bg3,
    'diff-added-row-bg': mix(bg, c.green2, 0.14),
    'diff-added-row-border': mix(bg, c.green2, 0.3),
    'diff-added-word-bg': mix(bg, c.green2, 0.32),
    'diff-removed-row-bg': mix(bg, c.red2, 0.14),
    'diff-removed-row-border': mix(bg, c.red2, 0.3),
    'diff-removed-word-bg': mix(bg, c.red2, 0.32),
    'diff-moved-row-bg': mix(bg, c.yellow2, 0.14),
    'diff-moved-row-border': mix(bg, c.yellow2, 0.3),
    'diff-inactive': c.bg1,
  };

  const states = { error: c.red2, success: c.green2, warning: c.yellow2, info: c.blue2 };
  for (const [name, color] of Object.entries(states)) {
    ui[`${name}-text`] = color;
    ui[`${name}-bg`] = mix(bg, color, 0.15);
    ui[`${name}-border`] = mix(bg, color, 0.4);
  }
  ui['error-bg-hover'] = mix(bg, c.red2, 0.22);
  ui['error-bg-active'] = mix(bg, c.red2, 0.3);

  const secondaryDark = [c.bg4, c.grey, c.grey, c.fg4, c.fg3, c.fg2, c.fg1, c.fg1, c.fg1];
  secondaryDark.forEach((color, i) => {
    ui[`secondary-dark-${i + 5}`] = color;
  });

  const lighter = isDark ? c.fg0 : c.bgHard;
  const darker = isDark ? c.bgHard : c.fg0;
  const shaded: Record<string, Hex> = {
    red: c.red2,
    orange: c.orange2,
    yellow: c.yellow2,
    olive: c.green1,
    green: c.green2,
    teal: c.aqua2,
    violet: c.purple1,
    purple: c.purple2,
    pink: c.purple2,
    brown: c.orange1,
    grey: c.grey,
    black: isDark ? c.bgHard : c.fg0,
  };
  for (const [name, color] of Object.entries(shaded)) {
    // Forgejo has no light violet and no dark grey.
    if (name !== 'violet') {
      ui[`${name}-light`] = mix(color, lighter, 0.15);
    }
    if (name !== 'grey') {
      ui[`${name}-dark-1`] = mix(color, darker, 0.1);
      ui[`${name}-dark-2`] = mix(color, darker, 0.2);
    }
  }

  const badges = { red: c.red2, green: c.green2, yellow: c.yellow2, orange: c.orange2 };
  for (const [name, color] of Object.entries(badges)) {
    ui[`${name}-badge`] = color;
    ui[`${name}-badge-bg`] = `${color}22`;
    ui[`${name}-badge-hover-bg`] = `${color}44`;
  }

  const indicators = { offline: c.grey, idle: c.green2, active: c.blue2 };
  for (const [name, color] of Object.entries(indicators)) {
    ui[`indicator-${name}`] = color;
    ui[`indicator-${name}-20`] = `${color}1a`;
  }

  Object.assign(ui, {
    'pure-black': darker,
    'thin-red-highlight': c.red2,
    'danger-bg': mix(bg, c.red2, 0.15),
    'header-wrapper-transparent': `${bg}00`,
    'markup-code-inline': c.bg1,
    'text-focus': c.fg0,
    'expand-button': c.bg2,
    'placeholder-text': c.fg4,
    'editor-line-highlight': c.bg1,
    'project-board-bg': c.bg1,
    'project-board-dark-label': c.fg4,
    'label-bg-alt': c.bg2,
    'overlay-backdrop': `${c.bgHard}c0`,
    'selection-bg': c.fg2,
    'selection-fg': bg,
  });

  const ansi: Record<string, Hex> = {
    black: c.bg1,
    red: c.red1,
    green: c.green1,
    yellow: c.yellow1,
    blue: c.blue1,
    magenta: c.purple1,
    cyan: c.aqua1,
    white: c.fg4,
    'bright-black': c.grey,
    'bright-red': c.red2,
    'bright-green': c.green2,
    'bright-yellow': c.yellow2,
    'bright-blue': c.blue2,
    'bright-magenta': c.purple2,
    'bright-cyan': c.aqua2,
    'bright-white': c.fg1,
  };
  for (const [name, color] of Object.entries(ansi)) {
    ui[`ansi-${name}`] = color;
  }

  const syntax: [string, Hex][] = [
    ['c c1 ch cm cs', c.grey],
    ['cp cpf', c.orange2],
    ['k kc kd kp kr', c.red2],
    ['kn', c.aqua2],
    ['kt', c.yellow2],
    ['o ow', c.aqua2],
    ['p', c.fg4],
    ['s s1 s2 sa sb sc sd dl sh sx', c.green2],
    ['sr', c.orange2],
    ['se', c.red2],
    ['si', c.aqua2],
    ['m mb mf mh mi mo il no', c.purple2],
    ['n nx', c.fg1],
    ['nv vc vg vi', c.blue2],
    ['nf fm', c.aqua2],
    ['nb', c.orange2],
    ['bp', c.purple2],
    ['nc nn ne', c.yellow2],
    ['nt', c.aqua2],
    ['na', c.yellow2],
    ['gd', c.red2],
    ['gi', c.green2],
    ['ge gp gs', c.fg1],
    ['gh ni', c.yellow2],
    ['go w', c.grey],
    ['gr nl', c.red2],
    ['gt ss', c.orange2],
    ['gu', c.green2],
    ['nd', c.aqua2],
  ];

  return [
    `@import "theme-forgejo-${scheme}.css";`,
    '',
    ':root {',
    ...Object.entries(ui).map(([name, value]) => `  --color-${name}: ${value};`),
    '}',
    '',
    `a { color: ${c.blue2}; }`,
    '',
    ...syntax.map(
      ([classes, color]) =>
        `${classes.split(' ').map((name) => `.chroma .${name}`).join(', ')} { color: ${color}; }`,
    ),
    '.chroma .c, .chroma .c1, .chroma .cm, .chroma .ch, .chroma .cs { font-style: italic; }',
    '',
  ].join('\n');
}
