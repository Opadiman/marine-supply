import {cp, readFile, readdir, writeFile} from 'node:fs/promises';
import {spawnSync} from 'node:child_process';

const base = '/marine-supply';
const result = spawnSync(process.execPath, ['scripts/build.mjs'], {
  stdio: 'inherit',
  env: {...process.env, SITE_URL: `https://opadiman.github.io${base}`},
});
if (result.status !== 0) process.exit(result.status || 1);
await cp('dist', 'docs', {recursive: true});
async function adapt(directory) {
  for (const entry of await readdir(directory, {withFileTypes: true})) {
    const path = `${directory}/${entry.name}`;
    if (entry.isDirectory()) await adapt(path);
    else if (/\.(html|css)$/.test(entry.name)) {
      const source = await readFile(path, 'utf8');
      // Prefix local URLs, including each URL in responsive image srcsets.
      const adapted = entry.name.endsWith('.html')
        ? source
          .replace(/((?:href|src|poster|data-src)=")\/(?!\/)/g, `$1${base}/`)
          .replace(/srcset="([^"]*)"/g, (_, value) => `srcset="${value.replace(/(^|,\s*)\/(?!\/)/g, `$1${base}/`)}"`)
        : source.replace(/(url\(["']?)\/(?!\/)/g, `$1${base}/`);
      await writeFile(path, adapted);
    }
  }
}
await adapt('docs');
await writeFile('docs/.nojekyll', '');
console.log(`GitHub Pages build: docs → https://opadiman.github.io${base}/`);
