import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import prettier from "prettier";

const packageDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const svgDir = path.resolve(packageDir, "../core/assets/icons");
const outputFile = path.resolve(packageDir, "src/components/icon/IconMap.ts");

const TOGGLABLE_SUFFIX = /_(outlined|filled)$/;

const fileNames = fs
  .readdirSync(svgDir)
  .filter((file) => file.endsWith(".svg"))
  .map((file) => path.basename(file, ".svg"))
  .sort();

const regularNames = fileNames.filter((name) => !TOGGLABLE_SUFFIX.test(name));
const togglableNames = [
  ...new Set(fileNames.filter((name) => TOGGLABLE_SUFFIX.test(name)).map((name) => name.replace(TOGGLABLE_SUFFIX, ""))),
];

for (const name of togglableNames) {
  for (const appearance of ["outlined", "filled"]) {
    if (!fileNames.includes(`${name}_${appearance}`)) {
      console.error(`Missing ${appearance} variant for togglable icon "${name}".`);
      process.exit(1);
    }
  }
}

const toKey = (name) => name.replaceAll("_", "-");
const toLoader = (name) => `() => import("@design-system-rte/core/assets/icons/${name}.svg?raw")`;

const content = `// This file is auto-generated. Do not edit manually.

import { isValidIconName as isValidIconNameShared } from "@design-system-rte/core/components/icon/icon-utils";

export const RegularIcons = {
${regularNames.map((name) => `  "${toKey(name)}": ${toLoader(name)},`).join("\n")}
};

export const TogglableIcons = {
${togglableNames
  .map(
    (name) =>
      `  "${toKey(name)}": {\n    outlined: ${toLoader(`${name}_outlined`)},\n    filled: ${toLoader(`${name}_filled`)},\n  },`,
  )
  .join("\n")}
};

export function isValidIconName(name: string): boolean {
  return isValidIconNameShared(name, RegularIcons, TogglableIcons);
}
`;

const prettierConfig = await prettier.resolveConfig(outputFile);
fs.writeFileSync(outputFile, await prettier.format(content, { ...prettierConfig, filepath: outputFile }));
console.log(`${regularNames.length} regular and ${togglableNames.length} togglable icons written to IconMap.ts`);
