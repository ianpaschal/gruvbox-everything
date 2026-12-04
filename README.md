# gruvbox-everything

Gruvbox themes for everything, generated from one palette.

Every port comes in dark and light, each with hard, medium and soft contrast. The built files are in the `dist/` folder, so nothing needs to be built to use them.

## Ports

### Forgejo

1. Copy the files from `dist/forgejo/` to `custom/public/assets/css/` on the server.
2. Add the theme names to `THEMES` under `[ui]` in `app.ini`, keeping any existing ones, e.g. `gruvbox-dark-medium`.
3. Restart Forgejo, then pick a theme under Settings > Appearance.

#### Without server access

1. Set Forgejo's theme to the built-in light or dark, matching the variant.
2. In the Stylus extension, create a style for your Forgejo domain.
3. Paste in a file from `dist/forgejo/` without the `@import` line, change `:root` to `:root:root`, and save.

### Firefox

1. Open `about:debugging#/runtime/this-firefox`.
2. Click "Load Temporary Add-on" and select a `manifest.json` under `dist/firefox/`.

Temporary add-ons are removed when Firefox restarts.

### Jira Cloud

1. Set Jira's appearance to light or dark, matching the variant.
2. In the Stylus extension, create a style for `atlassian.net`.
3. Paste in a file from `dist/jira/` and save.

### GitHub

1. Set GitHub's appearance to light or dark, matching the variant.
2. In the Stylus extension, create a style for `github.com`.
3. Paste in a file from `dist/github/` and save.

### TrueNAS

1. Pick a built-in dark or light theme in TrueNAS, matching the variant.
2. In the Stylus extension, create a style for your TrueNAS address.
3. Paste in a file from `dist/truenas/` and save.

### Jellyfin

1. Pick a built-in dark or light theme in Jellyfin, matching the variant.
2. Paste in a file from `dist/jellyfin/` as custom CSS: for everyone, under Branding in the dashboard; for one client, under Display in your own settings.

## Credits

These ports are based on [Gruvbox Theme for VS Code](https://github.com/jdinhify/vscode-theme-gruvbox) by [jdinhify](https://github.com/jdinhify), which is in turn based on the original [Gruvbox](https://github.com/morhetz/gruvbox) by [morhetz](https://github.com/morhetz).

## License

[MIT](LICENSE)
