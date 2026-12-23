/**
 * The .module.scss files of this package are copies of the React ones.
 * Reports the files that differ; with --write, copies them again from React.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const packageDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const vueDir = path.join(packageDir, "src");
const reactDir = path.resolve(packageDir, "../react/src");
const shouldWrite = process.argv.includes("--write");

const stylesheets = fs
  .readdirSync(vueDir, { recursive: true })
  .filter((file) => file.endsWith(".module.scss"))
  .sort();

let outdatedCount = 0;
let missingCount = 0;

for (const file of stylesheets) {
  const reactFile = path.join(reactDir, file);

  if (!fs.existsSync(reactFile)) {
    console.error(`No React counterpart: ${file}`);
    missingCount++;
    continue;
  }

  const reactStyles = fs.readFileSync(reactFile, "utf8");
  if (reactStyles === fs.readFileSync(path.join(vueDir, file), "utf8")) {
    continue;
  }

  outdatedCount++;
  if (shouldWrite) {
    fs.writeFileSync(path.join(vueDir, file), reactStyles);
    console.log(`Updated from React: ${file}`);
  } else {
    console.error(`Differs from React: ${file}`);
  }
}

const isInSync = missingCount === 0 && (outdatedCount === 0 || shouldWrite);
if (isInSync) {
  console.log(`${stylesheets.length} stylesheets in sync with React.`);
} else if (!shouldWrite && outdatedCount > 0) {
  console.error('Review the React changes, then run "npm run sync:styles".');
}
process.exit(isInSync ? 0 : 1);
