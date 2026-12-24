// Optional browser smoke check. Start `hugo server` and a Chromium browser with
// `--remote-debugging-port=9222` before running this script.
import assert from 'node:assert/strict';

const base = process.env.NOVADOCS_URL ?? 'http://127.0.0.1:1314/';
const targets = await (await fetch('http://127.0.0.1:9222/json/list')).json();
const target = targets.find(item => item.type === 'page' && item.webSocketDebuggerUrl);
assert.ok(target, 'No page target found on the browser debugging port.');
const socket = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((resolve, reject) => { socket.onopen = resolve; socket.onerror = reject; });
let nextId = 0;
const pending = new Map();
socket.onmessage = event => {
  const message = JSON.parse(event.data);
  if (message.id && pending.has(message.id)) {
    pending.get(message.id)(message);
    pending.delete(message.id);
  }
};
const send = (method, params = {}) => new Promise(resolve => {
  const id = ++nextId;
  pending.set(id, resolve);
  socket.send(JSON.stringify({ id, method, params }));
});
const evaluate = async expression => {
  const response = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true, userGesture: true });
  if (response.result.exceptionDetails) throw new Error(response.result.exceptionDetails.text);
  return response.result.result.value;
};
const waitFor = async (expression, description) => {
  for (let i = 0; i < 30; i++) {
    if (await evaluate(expression)) return;
    await new Promise(resolve => setTimeout(resolve, 100));
  }
  assert.fail(`Timed out waiting for ${description}`);
};

await send('Page.enable');
await send('Runtime.enable');
await send('Page.navigate', { url: base });
await waitFor('document.readyState === "complete" && document.querySelectorAll(".home-card").length === 3', 'the three category cards');

const themeBefore = await evaluate('document.documentElement.dataset.theme');
await evaluate('document.getElementById("theme-toggle").click()');
const themeAfter = await evaluate('document.documentElement.dataset.theme');
assert.notEqual(themeAfter, themeBefore, 'Theme button should switch themes.');
assert.ok(await evaluate('localStorage.getItem("novadocs-theme")'), 'Theme choice should persist.');

await evaluate('document.dispatchEvent(new KeyboardEvent("keydown", {key:"k",ctrlKey:true,bubbles:true}))');
assert.equal(await evaluate('document.getElementById("search-dialog").open'), true, 'Ctrl+K should open search.');
await evaluate('document.getElementById("search-input").value="authentication"; document.getElementById("search-input").dispatchEvent(new Event("input",{bubbles:true}))');
await waitFor('document.querySelector(".search-result")?.textContent.toLowerCase().includes("authentication")', 'search results');

await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
assert.equal(await evaluate('getComputedStyle(document.getElementById("mobile-menu")).display !== "none"'), true, 'Mobile menu should be visible at a phone width.');
await evaluate('document.getElementById("mobile-menu").click()');
assert.equal(await evaluate('document.getElementById("sidebar").classList.contains("is-open")'), true, 'Mobile menu should open the sidebar.');
assert.equal(await evaluate('document.getElementById("mobile-backdrop").classList.contains("is-visible")'), true, 'Open mobile navigation should show its backdrop.');

await send('Page.navigate', { url: new URL('docs/api/authentication/', base).href });
await waitFor('document.querySelector(".toc a[href=\\"#send-a-token\\"]")', 'the generated table of contents');
assert.equal(await evaluate('document.documentElement.dataset.theme'), themeAfter, 'Theme choice should persist between pages.');
await evaluate('document.querySelector(".toc a[href=\\"#send-a-token\\"]").click()');
assert.equal(await evaluate('location.hash'), '#send-a-token', 'TOC links should navigate to their heading.');
assert.ok(await evaluate('document.querySelector(".copy-button")'), 'Code blocks should receive copy buttons.');
await send('Browser.grantPermissions', { origin: new URL(base).origin, permissions: ['clipboardReadWrite', 'clipboardSanitizedWrite'] });
await evaluate('document.querySelector(".copy-button").click()');
await waitFor('document.querySelector(".copy-button").textContent === "Copied"', 'the code-copy confirmation');
await evaluate('Object.defineProperty(window,"scrollY",{value:700,configurable:true}); dispatchEvent(new Event("scroll"))');
assert.equal(await evaluate('document.getElementById("back-top").classList.contains("is-visible")'), true, 'Back-to-top should appear after a scroll event.');
assert.ok(await evaluate('parseFloat(document.getElementById("reading-progress").style.width) > 0'), 'Reading progress should update after a scroll event.');
console.log('Browser smoke check passed: category cards, theme persistence, Ctrl+K search, mobile navigation, TOC, clipboard copy, reading progress, and back-to-top.');
socket.close();
