export type Scheme = 'dark' | 'light';
export type Contrast = 'hard' | 'medium' | 'soft';
export type Hex = `#${string}`;

const dark = {
  bg1: '#3c3836',
  bg2: '#504945',
  bg3: '#665c54',
  bg4: '#7c6f64',
  grey: '#928374',
  fg0: '#fbf1c7',
  fg1: '#ebdbb2',
  fg2: '#d5c4a1',
  fg3: '#bdae93',
  fg4: '#a89984',
  red1: '#cc241d',
  red2: '#fb4934',
  green1: '#98971a',
  green2: '#b8bb26',
  yellow1: '#d79921',
  yellow2: '#fabd2f',
  blue1: '#458588',
  blue2: '#83a598',
  purple1: '#b16286',
  purple2: '#d3869b',
  aqua1: '#689d6a',
  aqua2: '#8ec07c',
  orange1: '#d65d0e',
  orange2: '#fe8019',
} satisfies Record<string, Hex>;

const light: Record<keyof typeof dark, Hex> = {
  bg1: '#ebdbb2',
  bg2: '#d5c4a1',
  bg3: '#bdae93',
  bg4: '#a89984',
  grey: '#928374',
  fg0: '#282828',
  fg1: '#3c3836',
  fg2: '#504945',
  fg3: '#665c54',
  fg4: '#7c6f64',
  red1: '#cc241d',
  red2: '#9d0006',
  green1: '#98971a',
  green2: '#79740e',
  yellow1: '#d79921',
  yellow2: '#b57614',
  blue1: '#458588',
  blue2: '#076678',
  purple1: '#b16286',
  purple2: '#8f3f71',
  aqua1: '#689d6a',
  aqua2: '#427b58',
  orange1: '#d65d0e',
  orange2: '#af3a03',
};

const backgrounds: Record<Scheme, Record<Contrast, Hex>> = {
  dark: { hard: '#1d2021', medium: '#282828', soft: '#32302f' },
  light: { hard: '#f9f5d7', medium: '#fbf1c7', soft: '#f2e5bc' },
};

export type Colors = Record<keyof typeof dark, Hex> & {
  bg: Hex;
  bgHard: Hex;
};

export interface Variant {
  scheme: Scheme;
  contrast: Contrast;
  colors: Colors;
}

export const variants: Variant[] = (['dark', 'light'] as const).flatMap((scheme) =>
  (['hard', 'medium', 'soft'] as const).map((contrast) => ({
    scheme,
    contrast,
    colors: {
      ...(scheme === 'dark' ? dark : light),
      bg: backgrounds[scheme][contrast],
      bgHard: backgrounds[scheme].hard,
    },
  })),
);

/** Blends from `a` toward `b` by `amount` (0 to 1). */
export function mix(a: Hex, b: Hex, amount: number): Hex {
  const channels = [1, 3, 5].map((i) => {
    const from = parseInt(a.slice(i, i + 2), 16);
    const to = parseInt(b.slice(i, i + 2), 16);
    return Math.round(from * (1 - amount) + to * amount)
      .toString(16)
      .padStart(2, '0');
  });
  return `#${channels.join('')}`;
}
