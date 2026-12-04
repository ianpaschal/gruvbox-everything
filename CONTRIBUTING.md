# Contributing

New ports and fixes are welcome.

## Setup

Node 22.18 or newer is required. There are no dependencies to install.

```sh
npm run build
```

## Adding a port

1. Create `templates/<name>.ts` exporting `filename(variant)` and `render(variant)`.
2. Register it in `build.ts`.
3. Add installation steps to `README.md`.
4. Record what the variable names are based on in `SOURCES.md`.
5. Run the build and commit the generated `dist/` files.

## Guidelines

- Take colors from `palette.ts`, or blend them with `mix`. The palette follows [morhetz/gruvbox](https://github.com/morhetz/gruvbox).
- Cover all six variants.
- Never edit files in `dist/` by hand.
- Do not use TypeScript's `any` type.
- In the pull request, say which app version the port was tested on and include a screenshot.
