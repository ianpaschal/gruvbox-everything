import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

import { variants, type Variant } from './palette.ts';
import * as firefox from './templates/firefox.ts';
import * as forgejo from './templates/forgejo.ts';
import * as github from './templates/github.ts';
import * as jellyfin from './templates/jellyfin.ts';
import * as jira from './templates/jira.ts';
import * as truenas from './templates/truenas.ts';

interface Port {
  filename: (variant: Variant) => string;
  render: (variant: Variant) => string;
}

const ports: Record<string, Port> = { firefox, forgejo, github, jellyfin, jira, truenas };

rmSync(join(import.meta.dirname, 'dist'), { recursive: true, force: true });

for (const [name, port] of Object.entries(ports)) {
  const dist = join(import.meta.dirname, 'dist', name);
  for (const variant of variants) {
    const path = join(dist, port.filename(variant));
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, port.render(variant));
  }
}
