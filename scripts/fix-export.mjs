// On Windows, `next build` writes prefetch files as `about/__next.about/__PAGE__.txt`,
// but the browser asks for `about/__next.about.__PAGE__.txt`. This renames them.
// On other systems it finds nothing to do.
import { readdirSync, renameSync, rmdirSync } from "node:fs";
import { join } from "node:path";

function flatten(dir, prefix, target) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const name = `${prefix}.${e.name}`;
    if (e.isDirectory()) flatten(join(dir, e.name), name, target);
    else renameSync(join(dir, e.name), join(target, name));
  }
  rmdirSync(dir);
}

function walk(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (!e.isDirectory()) continue;
    const path = join(dir, e.name);
    if (e.name.startsWith("__next.")) flatten(path, e.name, dir);
    else walk(path);
  }
}

walk("out");
