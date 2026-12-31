// Installs the package the way people do and uses it in every way the README shows, so a broken one never reaches them.
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
const root = fileURLToPath(new URL("../", import.meta.url)), app = mkdtempSync(join(tmpdir(), "sherbet-")), run = (cmd, args, cwd) => execFileSync(cmd, args, { cwd, encoding: "utf8" });
const { version } = JSON.parse(readFileSync(join(root, "package.json"), "utf8")), { GITHUB_REF_TYPE: type, GITHUB_REF_NAME: tag } = process.env;
if (type === "tag") assert.equal(tag, `v${version}`, "the release and package.json disagree on the version");

const [{ filename, size }] = JSON.parse(run("npm", ["pack", "--json", "--pack-destination", app], root));
writeFileSync(join(app, "package.json"), '{"type":"module"}');
run("npm", ["install", "--no-audit", "--no-fund", join(app, filename), "react", "react-dom"], app);
writeFileSync(join(app, "use.mjs"), `
  import assert from "node:assert/strict";
  import { createElement as h } from "react";
  import { renderToStaticMarkup as html } from "react-dom/server";
  import * as data from "sherbet-icons";
  import * as react from "sherbet-icons/react";
  import { SherbetProvider } from "sherbet-icons/react/core";
  import { register } from "sherbet-icons/element";
  import { states, swap } from "sherbet-icons/states";
  import catalog from "sherbet-icons/catalog.json" with { type: "json" };
  await import("sherbet-icons/all");
  assert.ok(catalog.length > 0);
  for (const f of [register, states, swap]) assert.equal(typeof f, "function");
  for (const { name, component: Name } of catalog) {
    const one = (await import("sherbet-icons/icons/" + name)).default;
    assert.deepEqual(data[Name], one, name);
    assert.match(html(h(SherbetProvider, null, h(react[Name], { label: name }))), /<svg/, name);
  }
  console.log(JSON.stringify(catalog.map((i) => i.name)));
`);
const names = JSON.parse(run("node", ["use.mjs"], app)), at = join(app, "node_modules/sherbet-icons");
for (const d of ["svg", "svg-light", "svg-dark", "svg-animated"]) assert.deepEqual(readdirSync(join(at, d)).sort(), names.map((n) => `${n}.svg`).sort(), d);
// The script tag's file may outlive its version in a browser, so it cannot lean on a file that only this version has
assert.doesNotMatch(readFileSync(join(at, "dist/cdn.js"), "utf8"), /engine-/);
for (const page of ["README.md", "ICONS.md"]) for (const [, f] of readFileSync(join(root, page), "utf8").matchAll(/src="([^":]+)"/g)) assert.ok(existsSync(join(root, f)), `${page} shows ${f}, which is not here`);
console.log(`sherbet-icons ${version}: ${names.length} icons, ${(size / 1048576).toFixed(1)} MB, all in working order`);
