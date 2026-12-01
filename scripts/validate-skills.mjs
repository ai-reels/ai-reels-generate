#!/usr/bin/env node
// Checks every SKILL.md: frontmatter with name (matching its folder, kebab-case, <= 64 chars)
// and description (<= 1024 chars), plus versions agreeing across the manifests.
// Usage: node scripts/validate-skills.mjs
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const errors = [];

for (const plugin of readdirSync(join(root, "plugins"))) {
  const skillsDir = join(root, "plugins", plugin, "skills");
  if (!existsSync(skillsDir)) continue;

  for (const skill of readdirSync(skillsDir)) {
    const file = join(skillsDir, skill, "SKILL.md");
    if (!existsSync(file)) {
      errors.push(`${plugin}/${skill}: missing SKILL.md`);
      continue;
    }
    const text = readFileSync(file, "utf8");
    const match = text.match(/^---\n([\s\S]*?)\n---\n/);
    if (!match) {
      errors.push(`${skill}: no frontmatter`);
      continue;
    }
    const meta = Object.fromEntries(
      match[1].split("\n").map((l) => l.split(/:(.*)/s).map((s) => s.trim())).filter((p) => p[0])
    );
    if (meta.name !== skill) errors.push(`${skill}: name "${meta.name}" must equal the folder name`);
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(meta.name ?? "") || meta.name.length > 64)
      errors.push(`${skill}: name must be kebab-case, up to 64 characters`);
    if (!meta.description) errors.push(`${skill}: description is required`);
    else if (meta.description.length > 1024)
      errors.push(`${skill}: description is ${meta.description.length} characters (max 1024)`);
    if (text.length - match[0].length < 200) errors.push(`${skill}: body looks empty`);
  }

  const pluginJson = JSON.parse(readFileSync(join(root, "plugins", plugin, ".claude-plugin", "plugin.json"), "utf8"));
  const market = JSON.parse(readFileSync(join(root, ".claude-plugin", "marketplace.json"), "utf8"));
  const entry = market.plugins.find((p) => p.name === pluginJson.name);
  if (!entry) errors.push(`${plugin}: not listed in marketplace.json`);
  else if (entry.version !== pluginJson.version)
    errors.push(`${plugin}: version ${pluginJson.version} in plugin.json, ${entry.version} in marketplace.json`);
}

if (errors.length) {
  console.error(errors.map((e) => `✗ ${e}`).join("\n"));
  process.exit(1);
}
console.log("✓ skills and manifests look valid");
