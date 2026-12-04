import { mix, type Variant } from '../palette.ts';

export const filename = ({ scheme, contrast }: Variant): string =>
  `gruvbox-jira-${scheme}-${contrast}.css`;

export function render({ colors: c }: Variant): string {
  const { bg, bg1, bg2, bg3, bg4, fg0, fg1: fg, aqua2: accent } = c;

  const tokens: Record<string, string> = {
    surface: bg,
    'surface-hovered': bg1,
    'surface-pressed': bg2,
    'surface-sunken': mix(bg, bg1, 0.4),
    'surface-raised': bg1,
    'surface-raised-hovered': bg2,
    'surface-raised-pressed': bg3,
    'surface-overlay': bg1,
    'surface-overlay-hovered': bg2,
    'surface-overlay-pressed': bg3,
    text: fg,
    'text-subtle': c.fg3,
    'text-subtlest': c.fg4,
    'text-disabled': c.grey,
    'text-inverse': bg,
    'text-brand': accent,
    'text-selected': accent,
    link: c.blue2,
    'link-pressed': c.blue1,
    'link-visited': c.purple2,
    icon: fg,
    'icon-subtle': c.fg3,
    'icon-brand': accent,
    'icon-selected': accent,
    border: bg2,
    'border-bold': bg4,
    'border-input': bg3,
    'border-focused': accent,
    'border-brand': accent,
    'border-selected': accent,
    'background-input': bg,
    'background-input-hovered': bg1,
    'background-input-pressed': bg,
    'background-neutral': bg1,
    'background-neutral-hovered': bg2,
    'background-neutral-pressed': bg3,
    'background-neutral-subtle-hovered': bg1,
    'background-neutral-subtle-pressed': bg2,
    'background-brand-bold': accent,
    'background-brand-bold-hovered': mix(accent, fg0, 0.15),
    'background-brand-bold-pressed': mix(accent, fg0, 0.3),
    'background-selected': mix(bg, accent, 0.18),
    'background-selected-hovered': mix(bg, accent, 0.26),
    'background-selected-pressed': mix(bg, accent, 0.34),
  };

  const states = {
    danger: c.red2,
    success: c.green2,
    warning: c.yellow2,
    information: c.blue2,
    discovery: c.purple2,
  };
  for (const [name, color] of Object.entries(states)) {
    tokens[`text-${name}`] = color;
    tokens[`icon-${name}`] = color;
    tokens[`border-${name}`] = color;
    tokens[`background-${name}`] = mix(bg, color, 0.18);
  }

  return [
    ':root:root,',
    'html[data-color-mode][data-theme] {',
    ...Object.entries(tokens).map(([name, value]) => `  --ds-${name}: ${value} !important;`),
    '}',
    '',
  ].join('\n');
}
