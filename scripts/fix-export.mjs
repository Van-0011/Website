// Next.js 16.5 on Windows writes out/price/__next.price/__PAGE__.txt, but the browser asks for
// out/price/__next.price.__PAGE__.txt. Without these files every page link first runs into a 404.
import { readdirSync, renameSync, rmSync } from "node:fs";
import { join, sep } from "node:path";

const folders = readdirSync("out", { recursive: true, withFileTypes: true }).filter(
  (entry) => entry.isDirectory() && entry.name.startsWith("__next."),
);
for (const { parentPath, name } of folders) {
  const folder = join(parentPath, name);
  for (const file of readdirSync(folder, { recursive: true, withFileTypes: true })) {
    if (file.isFile()) {
      const path = join(file.parentPath, file.name);
      renameSync(path, `${folder}.${path.slice(folder.length + 1).split(sep).join(".")}`);
    }
  }
  rmSync(folder, { recursive: true });
}
