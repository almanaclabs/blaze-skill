// Every skill names only tools Blaze offers a customer's own assistant, and
// only their arguments, so a renamed tool fails here instead of in someone's
// assistant. customer-tools.json is read from Blaze: refresh it from
// almanaclabs/blaze with
//   bin/rails runner 'offered = Agents::Registry.tools.select { it.personas.include?(Agents::Persona::CUSTOMER) }.sort_by(&:tool_name); puts JSON.pretty_generate({"tools" => offered.to_h { [it.tool_name, ([Agents::Tool::Binding::WORKSPACE_ARGUMENT] + it.arguments.keys).uniq.sort] }})'
// and keep the "source" line naming the commit it came from.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";

const root = new URL("../", import.meta.url);
const { tools } = JSON.parse(readFileSync(new URL("test/customer-tools.json", root)));
const names = new Set([...Object.keys(tools), ...Object.values(tools).flat()]);
const skillsDir = new URL("plugins/blaze/skills/", root);
const skills = readdirSync(skillsDir);

test("there is more than one skill", () => {
  assert.ok(skills.length >= 7, `found ${skills.length}`);
});

for (const skill of skills) {
  const text = readFileSync(new URL(`${skill}/SKILL.md`, skillsDir), "utf8");

  test(`${skill}: front matter is what skill registries require`, () => {
    const front = text.match(/^---\n([\s\S]+?)\n---\n/)?.[1] ?? "";
    const name = front.match(/^name: (.+)$/m)?.[1];
    const description = front.match(/^description: (.+)$/m)?.[1] ?? "";

    assert.equal(name, skill);
    assert.match(name, /^[a-z0-9]+(-[a-z0-9]+)*$/);
    assert.ok(name.length <= 64);
    assert.ok(description.length > 0 && description.length <= 1024);
  });

  test(`${skill}: names only Blaze's customer tools and their arguments`, () => {
    const named = [...new Set([...text.matchAll(/`([a-z]+_[a-z_]+)`/g)].map((m) => m[1]))];

    assert.ok(named.filter((n) => n in tools).length >= 3, "names at least three tools");
    assert.deepEqual(named.filter((n) => !names.has(n)), []);
  });
}

test("the plugin README describes every tool Blaze offers, and no others", () => {
  const readme = readFileSync(new URL("plugins/blaze/README.md", root), "utf8");
  const named = new Set([...readme.matchAll(/`([a-z]+(?:_[a-z]+)+|engage)`/g)].map((m) => m[1]));

  assert.deepEqual([...named].sort(), Object.keys(tools).sort());
});

test("no skill asks for another service's API key", () => {
  for (const skill of skills) {
    assert.doesNotMatch(readFileSync(new URL(`${skill}/SKILL.md`, skillsDir), "utf8"), /`api_key`/, skill);
  }
});
