// Serves the no-build examples at /examples/<name>/index.html and the shared theme at /examples/theme.css.
import { cpSync, rmSync } from 'node:fs'

rmSync('public/examples', { recursive: true, force: true })
for (const name of ['chain-info', 'privacy-tokens', 'theme.css']) {
  cpSync(`../examples/${name}`, `public/examples/${name}`, { recursive: true })
}
