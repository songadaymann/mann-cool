// npm run test:game-shell uses installed Chrome. Every request is intercepted,
// including play registration. No game assets, accounts or live API required.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { chromium } from "playwright-core";
import catalog from "../games.json" with { type: "json" };

const shell = await readFile("public/platform/v1/game-shell.js", "utf8");
const games = catalog.games.filter(game => game.status === "published");
const sizes = [[1366, 768], [768, 1024], [844, 390], [568, 320], [390, 844], [320, 568]];
const browser = await chromium.launch({ channel: "chrome" });

try {
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.route("**/*", route => {
    const path = new URL(route.request().url()).pathname;
    if (path === "/shell.js") return route.fulfill({ contentType: "application/javascript", body: shell });
    if (path === "/platform/config.json") return route.fulfill({ json: {
      tipUrl: "/tip", game: { sourceUrl: "https://example.org/", songs: [{ number: 1, url: "https://example.org/" }] },
    } });
    if (path.startsWith("/api/")) return route.fulfill({ json: { entries: [] } });
    return route.fulfill({ contentType: "text/html", body: `<!doctype html>
      <style>* { margin:0; padding:0; box-sizing:border-box } body { height:100vh }</style>
      <script defer src="/shell.js" data-leaderboard="true" data-player-identity="true"></script>
      <body><div id="root"></div></body>` });
  });
  for (const { slug } of games) {
    await page.goto(`https://shell.test/${slug}/`);
    await page.locator(".tip").waitFor({ state: "visible", timeout: 3000 });
    for (const [width, height] of sizes) {
      await page.setViewportSize({ width, height });
      const problems = await page.evaluate(() => {
        const host = document.querySelector("mann-cool-game-shell");
        const root = host.shadowRoot;
        const rect = selector => root.querySelector(selector).getBoundingClientRect();
        const buttons = [".home", ".tip", ".menu-button"].map(rect);
        const problems = [];
        const intersects = (a, b) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
        const inside = r => r.left >= 0 && r.top >= 0 && r.right <= innerWidth && r.bottom <= innerHeight;
        for (const [i, button] of buttons.entries()) {
          if (!inside(button) || button.width < 44 || button.height < 44) problems.push("inaccessible button");
          if (buttons.slice(i + 1).some(other => intersects(button, other))) problems.push("buttons overlap");
        }
        // Representative HUD bounds measured during play, including canvas text.
        const w = innerWidth;
        const hud = {
          mack: [[w/2 - 48, 14, 96, 48], [w - 150, 14, 140, 68]],
          hell: [[w/2 - 380, 6, 760, 36]],
          // Crypto Tax Nightmare replaces the counters with a centered rotation prompt in portrait.
          ctn: w < innerHeight ? [[0, innerHeight / 2 - 44, w, 88]] : [[0, 0, 180, 84]],
          chonksisyphus: [[0, 0, 155, 90], [w - 120, 0, 120, 48]],
          cyber: [[w - 120, 0, 120, 50]],
          dream: [[20, 20, 200, 118]],
          flighttosfo: [[w/2 - 180, 22, 360, 30]],
          protectgreenland: [[0, 0, w * .23, 130]],
          rcs: [[20, 20, 88, 38], [w/2 - 100, 20, 200, 48], [w - 80, 10, 70, 20]],
          kevin: [[0, 0, w, 90]],
          dontscroll: [[w/2 - 390, 12, 780, 116]],
          "coldplay-canoodle": [[0, 0, 80, 40], [w - 80, 0, 80, 40]],
          sledding: [[20, 20, 80, 40], [w - 390, 18, 370, 90], [w - 100, innerHeight - 70, 80, 50]],
          beepleblox: [[20, 20, 130, 104], [w - 136, 20, 116, 42]],
          lidstaysclosed: [[20, 20, 82, 24]],
          punkfling: [[0, 0, w, 70]],
        }[location.pathname.split("/")[1]] || [];
        for (const box of hud) {
          if (buttons.some(b => intersects(b, new DOMRect(...box)))) problems.push("game HUD covered");
        }
        if (document.elementFromPoint(w/2, innerHeight/2) === host) problems.push("playfield blocked");
        const toggle = root.querySelector(".menu-button");
        toggle.click();
        const menu = rect(".menu");
        if (!inside(menu) || menu.height < 44 || buttons.some(b => intersects(b, menu))) problems.push("menu clipped or covering buttons");
        document.body.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true }));
        if (!root.querySelector(".menu").hidden || toggle.ariaExpanded !== "false") problems.push("menu did not dismiss");
        return problems;
      });
      if (problems.length) errors.push(`${slug} ${width}×${height} – ${problems.join(", ")}`);
    }
  }

  // Opening a shell action must leave the game alone and retain keyboard dismissal.
  await page.evaluate(() => window.addEventListener("click", () => { window.gameClicked = true; }));
  await page.locator(".menu-button").click();
  await page.keyboard.press("Escape");
  assert.equal(await page.locator(".menu").isVisible(), false);
  await page.locator(".menu-button").click();
  await page.locator('[data-open="leaderboard"]').click();
  await page.locator('.backdrop:not([hidden]) .close').click();
  assert.equal(await page.evaluate(() => !!window.gameClicked), false);
  assert.deepEqual(errors, []);
  console.log(`Verified ${games.length} game shells at ${sizes.length} viewport sizes.`);
} finally {
  await browser.close();
}
