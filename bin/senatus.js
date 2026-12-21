#!/usr/bin/env node
// Placeholder release. It prints a notice and exits: no files are written,
// nothing is downloaded, and no data is sent anywhere.
import { readFileSync } from "node:fs";

const { version } = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
const args = process.argv.slice(2);

if (args.includes("--version") || args.includes("-v")) {
  console.log(version);
} else {
  console.log(`senatus ${version} (placeholder)

Senatus characters can't be installed yet, so this command did nothing.
No files were written and nothing was downloaded.

Follow https://senatus.dev for the first installable characters.
Source: https://github.com/farstar-studio/senatus`);
}
