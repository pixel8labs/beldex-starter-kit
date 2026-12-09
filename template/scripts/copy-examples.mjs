// Serves the no-build examples from the template at /examples/<name>/index.html.
import { cpSync, rmSync } from 'node:fs'

rmSync('public/examples', { recursive: true, force: true })
for (const name of ['chain-info', 'privacy-tokens']) {
  cpSync(`../examples/${name}`, `public/examples/${name}`, { recursive: true })
}
