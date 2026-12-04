import { mix, type Hex, type Variant } from '../palette.ts';

export const filename = ({ scheme, contrast }: Variant): string =>
  `gruvbox-jellyfin-${scheme}-${contrast}.css`;

const channels = (color: Hex): string =>
  [1, 3, 5].map((i) => parseInt(color.slice(i, i + 2), 16)).join(' ');

export function render({ scheme, colors: c }: Variant): string {
  const { bg, bg1, bg2, bg3, fg1: fg } = c;
  const paper = mix(bg, bg1, 0.5);

  const tokens: Record<string, string> = {
    'background-default': bg,
    'background-defaultChannel': channels(bg),
    'background-paper': paper,
    'background-paperChannel': channels(paper),
    'primary-main': c.aqua2,
    'primary-mainChannel': channels(c.aqua2),
    'primary-dark': mix(c.aqua2, c.fg0, 0.15),
    'primary-light': c.aqua1,
    'primary-contrastText': bg,
    'secondary-main': c.aqua2,
    'secondary-mainChannel': channels(c.aqua2),
    'secondary-contrastText': bg,
    'error-main': c.red2,
    'error-light': c.red1,
    'error-contrastText': bg,
    'warning-main': c.yellow2,
    'success-main': c.green2,
    'info-main': c.blue2,
    'starIcon-main': c.yellow2,
    'text-primary': fg,
    'text-primaryChannel': channels(fg),
    'text-secondary': c.fg3,
    'action-focus': `${bg3}66`,
    'action-hover': `${bg2}66`,
    divider: bg2,
    'AppBar-defaultBg': c.bgHard,
    'AppBar-transparentBg': `${c.bgHard}db`,
    'FilledInput-bg': bg1,
    'FilledInput-borderColor': bg1,
    'Button-inheritContainedBg': bg1,
    'Button-inheritContainedHoverBg': bg2,
    'SnackbarContent-bg': bg1,
    'SnackbarContent-color': fg,
    'Alert-infoFilledBg': c.blue2,
    'Alert-infoFilledColor': bg,
  };

  return [
    ':root:root,',
    'html[data-theme] {',
    `  color-scheme: ${scheme};`,
    ...Object.entries(tokens).map(([name, value]) => `  --jf-palette-${name}: ${value} !important;`),
    '}',
    '',
    // These surfaces are compiled to literal colors by Jellyfin, so variables don't reach them.
    '.collapseContent,',
    '.formDialogFooter:not(.formDialogFooter-clear),',
    '.formDialogHeader:not(.formDialogHeader-clear),',
    '.paperList,',
    '.visualCardBox,',
    '.cardBox:not(.visualCardBox) .cardPadder {',
    `  background-color: ${paper} !important;`,
    '}',
    '',
    `* { scrollbar-color: ${bg3} ${bg}; }`,
    '',
  ].join('\n');
}
