// Cursor's marketplace review checklist: a multi-plugin repository has
// .cursor-plugin/marketplace.json at its root, each listed plugin has its own
// .cursor-plugin/plugin.json, and every path a manifest names is relative,
// stays inside the plugin and exists.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const marketplacePath = join(root, ".cursor-plugin/marketplace.json");

test("the repository root has a Cursor marketplace manifest", () => {
  assert.ok(existsSync(marketplacePath), ".cursor-plugin/marketplace.json is missing");
});

const kebab = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const marketplace = existsSync(marketplacePath) ? JSON.parse(readFileSync(marketplacePath, "utf8")) : { plugins: [] };

for (const entry of marketplace.plugins) {
  test(`${entry.name}: manifest paths are relative, inside the plugin, and exist`, () => {
    assert.match(entry.name, kebab);
    const dir = join(root, normalize(entry.source));
    const manifest = JSON.parse(readFileSync(join(dir, ".cursor-plugin/plugin.json"), "utf8"));
    assert.equal(manifest.name, entry.name);
    for (const field of ["logo", "mcpServers"]) {
      const path = manifest[field];
      assert.equal(typeof path, "string", `${field} is not a path`);
      assert.ok(!/^[a-z]+:|^\/|(^|\/)\.\.(\/|$)/.test(path), `${field} must be a relative path inside the plugin: ${path}`);
      assert.ok(existsSync(join(dir, path)), `${field} names a missing file: ${path}`);
    }
  });
}
