import { cp, rm, mkdir, access } from "node:fs/promises";
import path from "node:path";

const repoRoot = path.resolve(process.cwd());
const source = path.join(repoRoot, "dist");
const destination = path.join(repoRoot, "extension", "media", "web");

try {
  await access(source);
} catch {
  console.error("Missing web build output at ./dist. Run `npm run build` first.");
  process.exit(1);
}

await rm(destination, { recursive: true, force: true });
await mkdir(destination, { recursive: true });
await cp(source, destination, { recursive: true });

console.log(`Copied web assets: ${source} -> ${destination}`);
