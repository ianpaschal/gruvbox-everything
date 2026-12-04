# Sources

Where each template's variable names come from. Update the entry when a template is checked or changed.

| Template | Source | Status (2026-12-04) |
|---|---|---|
| `firefox` | [MDN: theme manifest key](https://developer.mozilla.org/Add-ons/WebExtensions/manifest.json/theme) | Color and property names checked. MDN says `sidebar_highlight`, `sidebar_highlight_text`, `sidebar_border` and `tab_loading` have no effect in Firefox 157+. |
| `forgejo` | `/assets/css/theme-forgejo-dark.css` served by a running instance | Dark theme checked: 154 of 158 color variables match. `active-line` and `primary-dark-5` to `7` are not declared there, All variables and syntax classes it declares are now set. The light theme is not checked. |
| `github` | [primer/primitives](https://github.com/primer/primitives) | Partly checked. Control, overlay and some button and syntax names are unconfirmed. |
| `jellyfin` | [jellyfin-web themes](https://github.com/jellyfin/jellyfin-web/tree/master/src/themes) | Checked against the base theme styles. Some palette names are unconfirmed. |
| `jira` | [Atlassian design tokens](https://atlassian.design/components/tokens/all-tokens) | Not checked. Names were written without the source. |
| `truenas` | [truenas/webui theme service](https://github.com/truenas/webui/tree/master/src/app/modules/theme) | Checked. |

Checking names is not the same as testing against a running app.
