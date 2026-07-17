import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const root = new URL("..", import.meta.url).pathname;

function read(relativePath) {
  const fullPath = join(root, relativePath);
  assert.ok(existsSync(fullPath), `${relativePath} should exist`);
  return readFileSync(fullPath, "utf8");
}

const index = read("index.html");
const styles = read("styles.css");
const script = read("script.js");
const workflow = read(".github/workflows/pages.yml");

for (const requiredText of [
  "Kailun Zheng",
  "Recommender Systems",
  "Wuhan University",
  "JD",
  "Baidu",
  "Bilibili",
  "Shopee",
  "Research Lab Notebook",
]) {
  assert.ok(index.includes(requiredText), `index.html should include ${requiredText}`);
}

for (const href of [
  "posts/retrieval-ranking-notes.html",
  "posts/online-evaluation.html",
  "posts/recommender-systems-in-production.html",
]) {
  assert.ok(index.includes(`href=\"${href}\"`), `index.html should link ${href}`);
  read(href);
}

assert.match(index, /<html lang="en">/);
assert.match(index, /<meta name="viewport"/);
assert.match(index, /<main id="main-content">/);
assert.match(index, /aria-label="Primary navigation"/);
assert.ok(styles.includes(":focus-visible"), "styles.css should define keyboard focus styles");
assert.ok(script.includes("IntersectionObserver"), "script.js should enhance timeline visibility");
assert.ok(workflow.includes("actions/deploy-pages"), "Pages workflow should deploy GitHub Pages");

console.log("site-check passed");
