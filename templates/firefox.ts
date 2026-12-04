import type { Variant } from '../palette.ts';

export const filename = ({ scheme, contrast }: Variant): string =>
  `gruvbox-${scheme}-${contrast}/manifest.json`;

const title = (word: string): string => word[0].toUpperCase() + word.slice(1);

export function render({ scheme, contrast, colors: c }: Variant): string {
  const { bg, bg1, bg2, bg3, fg0, fg1: fg, fg4, aqua1, aqua2, orange2 } = c;

  const manifest = {
    manifest_version: 2,
    name: `Gruvbox ${title(scheme)} ${title(contrast)}`,
    version: '1.0',
    browser_specific_settings: {
      gecko: {
        id: `gruvbox-${scheme}-${contrast}@ianpaschal.com`,
        data_collection_permissions: { required: ['none'] },
      },
    },
    theme: {
      colors: {
        frame: bg,
        frame_inactive: bg,
        tab_background_text: fg4,
        tab_selected: bg1,
        tab_text: fg,
        tab_line: aqua1,
        tab_loading: aqua2,
        toolbar: bg1,
        toolbar_text: fg,
        bookmark_text: fg,
        icons: fg,
        icons_attention: orange2,
        toolbar_field: bg,
        toolbar_field_text: fg,
        toolbar_field_border: bg2,
        toolbar_field_focus: bg,
        toolbar_field_text_focus: fg,
        toolbar_field_border_focus: aqua1,
        toolbar_field_highlight: bg3,
        toolbar_field_highlight_text: fg0,
        toolbar_top_separator: bg1,
        toolbar_bottom_separator: bg2,
        toolbar_vertical_separator: bg3,
        popup: bg1,
        popup_text: fg,
        popup_border: bg2,
        popup_highlight: bg2,
        popup_highlight_text: fg0,
        sidebar: bg,
        sidebar_text: fg,
        sidebar_border: bg2,
        sidebar_highlight: bg2,
        sidebar_highlight_text: fg0,
        ntp_background: bg,
        ntp_card_background: bg1,
        ntp_text: fg,
        button_background_hover: bg2,
        button_background_active: bg3,
      },
      properties: { color_scheme: scheme, content_color_scheme: scheme },
    },
  };

  return `${JSON.stringify(manifest, null, 2)}\n`;
}
