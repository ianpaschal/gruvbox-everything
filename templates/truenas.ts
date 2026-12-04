import { mix, type Hex, type Variant } from '../palette.ts';

export const filename = ({ scheme, contrast }: Variant): string =>
  `gruvbox-truenas-${scheme}-${contrast}.css`;

export function render({ colors: c }: Variant): string {
  const { bg, bg1, bg2, bg3, fg0, fg1: fg } = c;

  const swatches: Record<string, Hex> = {
    yellow: c.yellow2,
    orange: c.orange2,
    red: c.red2,
    magenta: c.purple2,
    violet: c.purple1,
    blue: c.blue2,
    cyan: c.aqua2,
    green: c.green2,
    pink: c.purple2,
    aqua: c.aqua2,
    tomato: c.red1,
    teal: c.aqua1,
    slategray: c.grey,
    salmon: c.orange1,
  };

  const tokens: Record<string, string> = {
    // The page background is bg1 and cards are bg2 in TrueNAS.
    bg1: bg,
    bg2: mix(bg, bg1, 0.5),
    fg1: fg,
    fg2: c.fg2,
    'alt-bg1': bg1,
    'alt-bg2': bg2,
    'alt-fg1': c.fg4,
    'alt-fg2': c.fg3,
    ...swatches,
    ...Object.fromEntries(Object.keys(swatches).map((name) => [`${name}-txt`, bg])),
    primary: c.blue2,
    'primary-txt': bg,
    'primary-lighter': mix(c.blue2, fg0, 0.15),
    accent: bg2,
    'accent-txt': fg,
    highlight: fg,
    topbar: c.bgHard,
    'topbar-txt': fg,
    lines: bg2,
    'contrast-darker': bg,
    'contrast-darkest': c.bgHard,
    'contrast-lighter': bg1,
    'contrast-lightest': bg3,
  };

  return [
    ':root:root {',
    ...Object.entries(tokens).map(([name, value]) => `  --${name}: ${value} !important;`),
    '}',
    '',
  ].join('\n');
}
