import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "frontend", "dist");

function sha256(file) {
  return createHash("sha256").update(readFileSync(file)).digest("hex");
}

function read(file) {
  return readFileSync(file, "utf8");
}

function distAsset(ext) {
  const dir = path.join(dist, "assets");
  const file = readdirSync(dir).find((name) => name.endsWith(ext));
  assert.ok(file, `built ${ext} asset exists`);
  return read(path.join(dir, file));
}

test("build output contains the expected static site files", () => {
  for (const file of [
    "index.html",
    "favicon.svg",
    "Karan_Goel_Resume.pdf",
    "assets",
  ]) {
    assert.ok(existsSync(path.join(dist, file)), `dist/${file} exists`);
  }
});

test("public design assets match the approved hashes", () => {
  assert.equal(
    sha256(path.join(dist, "favicon.svg")),
    "0461bff4ed4a485922b5d5a4937d54a866fef2cf9d2380465c6a3321783e0ffe",
  );
  assert.equal(
    sha256(path.join(dist, "Karan_Goel_Resume.pdf")),
    "a6da7c223b5feca318d33304a4be7642ccb9bd71799c9ebfe2032f52f0fb2af4",
  );
});

test("built HTML uses relative assets, the color-scheme meta and no third-party fonts", () => {
  const html = read(path.join(dist, "index.html"));
  assert.match(html, /<html lang="en">/);
  assert.match(html, /<meta name="viewport"/);
  assert.match(html, /<meta name="color-scheme" content="light dark" \/>/);
  assert.match(html, /<meta name="text-scale" content="scale" \/>/);
  assert.match(html, /href="\.\/favicon\.svg"/);
  assert.match(html, /src="\.\/assets\/[^"]+\.js"/);
  assert.match(html, /href="\.\/assets\/[^"]+\.css"/);
  assert.match(html, /<title>Karan Goel — Systems &amp; AI Engineer<\/title>/);
  assert.doesNotMatch(html, /fonts\.googleapis\.com|fonts\.gstatic\.com/);
  assert.doesNotMatch(html, /data-theme/);
});

test("CSS uses the light-dark tokens and meta color-scheme override", () => {
  const source = read(path.join(root, "frontend", "site.css"));
  assert.match(source, /light-dark\(/);
  assert.match(source, /meta\[name="color-scheme"\]/);
  assert.match(source, /prefers-reduced-motion:\s*reduce/);
  assert.match(source, /forced-colors:\s*active/);
  const css = distAsset(".css");
  assert.match(css, /color-scheme:\s*light dark/);
  assert.match(css, /meta\[name=["']?color-scheme["']?\]/);
  assert.match(css, /prefers-color-scheme:\s*dark/);
  assert.doesNotMatch(css, /fonts\.googleapis\.com|fonts\.gstatic\.com/);
});

test("built JS includes the updated resume-matched sections and projects", () => {
  const js = distAsset(".js");
  for (const text of [
    "Systems & AI Engineer",
    "Agent Fleet",
    "coindcx-bot",
    "caddy-mcp-gateway",
    "forward-flow",
    "kgmail & kgssh",
    "writehere-agents",
    "Irrational Agents",
    "Signature-forgery detection",
    "Core competencies",
    "Languages",
    "color-scheme",
    "Karan_Goel_Resume.pdf",
  ]) {
    assert.ok(js.includes(text), `bundle includes ${text}`);
  }
  assert.doesNotMatch(js, /fonts\.googleapis\.com|fonts\.gstatic\.com/);
});

test("public output contains no phone link or phone number", () => {
  const html = read(path.join(dist, "index.html"));
  const js = distAsset(".js");
  const css = distAsset(".css");
  assert.doesNotMatch(html, /tel:/);
  assert.doesNotMatch(js, /tel:\+|\btel:\d/);
  for (const [name, content] of [
    ["index.html", html],
    ["bundle", js],
    ["styles", css],
  ]) {
    assert.doesNotMatch(content, /\+91[\s\d-]{8,}/, `${name} has no phone number`);
  }
});
