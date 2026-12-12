import {cp, writeFile} from 'node:fs/promises';
import {spawnSync} from 'node:child_process';

const domain = 'ttk-hermes.ru';
const result = spawnSync(process.execPath, ['scripts/build.mjs'], {
  stdio: 'inherit',
  env: {...process.env, SITE_URL: `https://${domain}`},
});
if (result.status !== 0) process.exit(result.status || 1);
await cp('dist', 'docs', {recursive: true});
await writeFile('docs/.nojekyll', '');
await writeFile('docs/CNAME', `${domain}\n`);
console.log(`GitHub Pages build: docs → https://${domain}/`);
