const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const script = fs.readFileSync(path.join(__dirname, "..", "assets", "js", "language.js"), "utf8");

function openPage(storage) {
  const select = {
    value: "",
    addEventListener(event, callback) {
      if (event === "change") this.change = callback;
    }
  };
  const nav = { textContent: "Experience", dataset: {} };
  const search = { setAttribute(name, value) { this[name] = value; } };
  let onReady;
  const document = {
    title: "Experience | Portfolio",
    documentElement: { dataset: {}, classList: { add() {} } },
    querySelectorAll(selector) {
      if (selector === ".language-select") return [select];
      if (selector.startsWith(".nav-list-link")) return [nav];
      return [];
    },
    querySelector(selector) {
      return selector === "#search-input" ? search : null;
    },
    addEventListener(event, callback) {
      if (event === "DOMContentLoaded") onReady = callback;
    }
  };
  const localStorage = {
    getItem(key) { return storage[key] || null; },
    setItem(key, value) { storage[key] = value; }
  };

  vm.runInNewContext(script, {
    document,
    localStorage,
    window: { japaneseTitles: { Experience: "経歴・活動" } },
    console
  });
  onReady();
  return { document, select, nav, search };
}

test("switches the language and saves it for the next page", () => {
  const storage = {};
  const first = openPage(storage);
  assert.equal(first.document.documentElement.lang, "en");
  first.select.value = "ja";
  first.select.change();
  assert.equal(first.document.documentElement.lang, "ja");
  assert.equal(first.nav.textContent, "経歴・活動");
  assert.equal(first.search.placeholder, "検索");
  assert.equal(storage.language, "ja");

  const next = openPage(storage);
  assert.equal(next.select.value, "ja");
  assert.equal(next.document.title, "経歴・活動 | Portfolio");
  next.select.value = "en";
  next.select.change();
  assert.equal(next.nav.textContent, "Experience");
  assert.equal(next.document.documentElement.lang, "en");
  assert.equal(storage.language, "en");
});

test("ignores an unsupported saved language", () => {
  const page = openPage({ language: "other" });
  assert.equal(page.select.value, "en");
  assert.equal(page.document.documentElement.lang, "en");
});
