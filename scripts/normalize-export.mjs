import { readdir, copyFile } from 'node:fs/promises';
import { resolve, join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Next.js 16 Windows exports can contain nested segment filenames while the
// client requests their dot-separated equivalents. Keep originals and add the
// portable filenames to the static artifact; never patch installed packages.
// Upstream: https://github.com/vercel/next.js/issues/85374
export async function normalizeExport(root) {
  let copied = 0;
  async function flatten(directory, destination, prefix) {
    for (const entry of await readdir(directory, { withFileTypes: true })) {
      const name = `${prefix}.${entry.name}`;
      if (entry.isDirectory())
        await flatten(join(directory, entry.name), destination, name);
      else if (entry.name.endsWith('.txt')) {
        await copyFile(join(directory, entry.name), join(destination, name));
        copied++;
      }
    }
  }
  async function walk(directory) {
    for (const entry of await readdir(directory, { withFileTypes: true })) {
      if (!entry.isDirectory() || entry.name === '_next') continue;
      const child = join(directory, entry.name);
      if (entry.name.startsWith('__next.'))
        await flatten(child, directory, entry.name);
      else await walk(child);
    }
  }
  await walk(root);
  return copied;
}
if (
  process.argv[1] &&
  resolve(process.argv[1]) === fileURLToPath(import.meta.url)
) {
  console.log(
    `Static export: normalized ${await normalizeExport(resolve('out'))} Windows segment paths.`,
  );
}
