#!/usr/bin/env bash
# Sets one version in plugin.json and marketplace.json (plugin entry and metadata).
# Usage: scripts/version-sync.sh 0.2.0
set -euo pipefail
version="${1:?usage: version-sync.sh <version>}"
root="$(cd "$(dirname "$0")/.." && pwd)"

node - "$root" "$version" <<'JS'
const fs = require("fs");
const [root, version] = process.argv.slice(2);
const write = (path, fn) => {
  const json = JSON.parse(fs.readFileSync(path, "utf8"));
  fn(json);
  fs.writeFileSync(path, JSON.stringify(json, null, 2) + "\n");
};
write(`${root}/plugins/ai-reels-generate/.claude-plugin/plugin.json`, (j) => { j.version = version; });
write(`${root}/.claude-plugin/marketplace.json`, (j) => {
  j.metadata.version = version;
  j.plugins.forEach((p) => { p.version = version; });
});
JS
echo "version set to $version"
