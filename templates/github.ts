import { mix, type Hex, type Variant } from '../palette.ts';

export const filename = ({ scheme, contrast }: Variant): string =>
  `gruvbox-github-${scheme}-${contrast}.css`;

export function render({ colors: c }: Variant): string {
  const { bg, bg1, bg2, bg3, bg4, fg1: fg } = c;

  const tokens: Record<string, string> = {
    'bgColor-default': bg,
    'bgColor-muted': mix(bg, bg1, 0.5),
    'bgColor-inset': c.bgHard,
    'bgColor-emphasis': bg3,
    'bgColor-disabled': bg1,
    'bgColor-neutral-muted': `${bg2}66`,
    'bgColor-neutral-emphasis': bg4,
    'fgColor-default': fg,
    'fgColor-muted': c.fg4,
    'fgColor-disabled': c.grey,
    'fgColor-onEmphasis': bg,
    'fgColor-link': c.blue2,
    'borderColor-default': bg2,
    'borderColor-muted': bg1,
    'borderColor-emphasis': bg4,

    'control-bgColor-rest': bg1,
    'control-bgColor-hover': bg2,
    'control-bgColor-active': bg3,
    'button-default-fgColor-rest': fg,
    'button-default-bgColor-rest': bg1,
    'button-default-bgColor-hover': bg2,
    'button-default-bgColor-active': bg3,
    'button-default-borderColor-rest': bg2,
    'button-primary-fgColor-rest': bg,
    'button-primary-bgColor-rest': c.green2,
    'button-primary-bgColor-hover': mix(c.green2, c.fg0, 0.15),
    'button-primary-bgColor-active': mix(c.green2, c.fg0, 0.3),
    'overlay-bgColor': bg1,

    'diffBlob-additionLine-bgColor': mix(bg, c.green2, 0.14),
    'diffBlob-additionNum-bgColor': mix(bg, c.green2, 0.22),
    'diffBlob-additionWord-bgColor': mix(bg, c.green2, 0.32),
    'diffBlob-deletionLine-bgColor': mix(bg, c.red2, 0.14),
    'diffBlob-deletionNum-bgColor': mix(bg, c.red2, 0.22),
    'diffBlob-deletionWord-bgColor': mix(bg, c.red2, 0.32),
    'diffBlob-hunkLine-bgColor': mix(bg, c.blue2, 0.12),
    'diffBlob-hunkNum-bgColor-rest': mix(bg, c.blue2, 0.25),
  };

  const states: Record<string, Hex> = {
    accent: c.aqua2,
    success: c.green2,
    attention: c.yellow2,
    severe: c.orange2,
    danger: c.red2,
    done: c.purple2,
  };
  for (const [name, color] of Object.entries(states)) {
    tokens[`fgColor-${name}`] = color;
    tokens[`bgColor-${name}-muted`] = mix(bg, color, 0.15);
    tokens[`bgColor-${name}-emphasis`] = color;
    tokens[`borderColor-${name}-muted`] = mix(bg, color, 0.4);
    tokens[`borderColor-${name}-emphasis`] = color;
  }

  const syntax: Record<string, Hex> = {
    comment: c.grey,
    constant: c.purple2,
    entity: c.yellow2,
    'entity-tag': c.aqua2,
    keyword: c.red2,
    string: c.green2,
    'string-regexp': c.orange2,
    variable: c.blue2,
    'storage-modifier-import': fg,
  };
  for (const [name, color] of Object.entries(syntax)) {
    tokens[`prettylights-syntax-${name}`] = color;
    tokens[`color-prettylights-syntax-${name}`] = color;
  }

  return [
    ':root:root,',
    '[data-color-mode][data-light-theme],',
    '[data-color-mode][data-dark-theme] {',
    ...Object.entries(tokens).map(([name, value]) => `  --${name}: ${value} !important;`),
    '}',
    '',
  ].join('\n');
}
