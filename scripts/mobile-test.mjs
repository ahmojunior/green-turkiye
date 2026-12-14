// Mobile layout test: plays the opening of a run in a headless phone-sized
// browser and checks that the game can actually be played there.
//
//   npm run test:mobile                      # uses Chrome found on this machine
//   CHROME_PATH=/path/to/chrome npm run test:mobile
//   SCREENSHOTS=out/ npm run test:mobile     # also saves a screenshot per viewport
//
// It needs no browser download: playwright-core drives an installed Chrome or
// Chromium. Every check is something a player on a phone would trip over:
// a control hidden behind another panel, a button too small to hit with a
// thumb, a card whose last choice sits below the screen, a page that scrolls
// sideways, or a "rotate your device" wall instead of the game.
import { createServer } from 'vite';
import { chromium } from 'playwright-core';
import { existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

// Smallest comfortable touch target. Apple asks for 44 pt, Material for 48 dp;
// 40 px still lands reliably and leaves room on a 320 px wide screen.
const MIN_TAP = 40;
// With a mouse, WCAG 2.2's 24 px minimum target size applies instead.
const MIN_CLICK = 24;
let minTap = MIN_TAP;

// Seeds to play per viewport. One is enough to catch a layout fault; more
// put crises and letters in more places (SEEDS=1,2,3,4 npm run test:mobile).
const SEEDS = (process.env.SEEDS ?? '1,2').split(',').map(Number);

const VIEWPORTS = [
    { name: 'iPhone SE portrait', width: 375, height: 667 },
    { name: 'Android small portrait', width: 360, height: 740 },
    { name: 'iPhone 14 portrait', width: 390, height: 844 },
    { name: 'iPhone SE landscape', width: 667, height: 375 },
    { name: 'iPhone 14 landscape', width: 844, height: 390 },
    { name: 'tablet portrait', width: 768, height: 1024 },
    { name: 'tablet landscape', width: 1024, height: 768 },
    // Not a phone: here only to show the desktop layout is left as it was.
    { name: 'laptop', width: 1366, height: 768, desktop: true },
];

const findChrome = () => {
    const candidates = [
        process.env.CHROME_PATH,
        '/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium', '/usr/bin/chromium-browser',
        '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
        'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    ];
    return candidates.find(p => p && existsSync(p));
};

const executablePath = findChrome();
if (!executablePath) {
    console.error('mobile test: no Chrome/Chromium found, set CHROME_PATH');
    process.exit(1);
}

const server = await createServer({ logLevel: 'error', server: { port: 0 } });
await server.listen();
const base = server.resolvedUrls.local[0];
const browser = await chromium.launch({ executablePath, headless: true });
const shotDir = process.env.SCREENSHOTS;
if (shotDir) mkdirSync(shotDir, { recursive: true });

// Is the element on screen, big enough to tap, and the topmost thing under its
// own centre (so a tap reaches it and not a panel lying over it)?
async function tappable(page, locator, label, failures, { minSize = minTap } = {}) {
    // Let entrance animations (a card scaling in) finish: mid-fade a 40 px
    // button measures smaller than it is. Endless ones (pulses) are skipped.
    await page.evaluate(() => Promise.all(document.getAnimations()
        .filter(an => an.effect?.getComputedTiming().iterations !== Infinity)
        .map(an => an.finished.catch(() => {}))));
    const box = await locator.boundingBox();
    if (!box) { failures.push(`${label}: not rendered`); return; }
    const vw = page.viewportSize().width;
    const vh = page.viewportSize().height;
    if (box.x < -1 || box.y < -1 || box.x + box.width > vw + 1 || box.y + box.height > vh + 1) {
        failures.push(`${label}: off screen (${Math.round(box.x)},${Math.round(box.y)} ${Math.round(box.width)}x${Math.round(box.height)})`);
        return;
    }
    if (box.width < minSize || box.height < minSize) {
        failures.push(`${label}: tap target ${Math.round(box.width)}x${Math.round(box.height)} px, needs ${minSize}`);
    }
    const covered = await locator.evaluate(el => {
        const r = el.getBoundingClientRect();
        const top = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
        if (!top || el === top || el.contains(top)) return null;
        return `${top.tagName.toLowerCase()}.${String(top.className).split(' ').slice(0, 3).join('.')}`;
    });
    if (covered) failures.push(`${label}: covered by ${covered}`);
}

// Every control on the game screen (End Day, sound and Mikey toggles, stat
// cards, panel handles, crisis nodes, letters) must be tappable, and no two
// may overlap: half of each would be a wrong tap.
async function sweep(page, when, failures) {
    const buttons = page.locator('button:visible');
    for (let i = 0; i < await buttons.count(); i++) {
        const b = buttons.nth(i);
        const label = await b.evaluate(el => el.getAttribute('aria-label') || el.dataset.hint || el.getAttribute('title') || el.textContent.trim().slice(0, 24) || 'button');
        await tappable(page, b, `${when}: "${label}"`, failures);
    }
    // No two controls may overlap: half of each would be a wrong tap.
    const overlaps = await page.evaluate(() => {
        const visible = [...document.querySelectorAll('button')].filter(b => {
            const r = b.getBoundingClientRect();
            const cs = getComputedStyle(b);
            return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none';
        });
        const name = b => b.getAttribute('aria-label') || b.dataset.hint || b.getAttribute('title') || b.textContent.trim().slice(0, 24);
        const out = [];
        for (let i = 0; i < visible.length; i++) for (let j = i + 1; j < visible.length; j++) {
            const a = visible[i].getBoundingClientRect();
            const b = visible[j].getBoundingClientRect();
            const w = Math.min(a.right, b.right) - Math.max(a.left, b.left);
            const h = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
            if (w > 2 && h > 2) out.push(`"${name(visible[i])}" and "${name(visible[j])}" overlap`);
        }
        return out;
    });
    failures.push(...overlaps.map(o => `${when}: ${o}`));

    // Mikey's hint must not sit on the played region or on a HUD panel.
    const hintClash = await page.evaluate(() => {
        const hint = document.querySelector('.mikey-bubble')?.closest('button');
        if (!hint || getComputedStyle(hint).visibility === 'hidden') return [];
        const h = hint.getBoundingClientRect();
        const hits = (r) => Math.min(h.right, r.right) - Math.max(h.left, r.left) > 2 && Math.min(h.bottom, r.bottom) - Math.max(h.top, r.top) > 2;
        const out = [];
        const clip = document.querySelector('path[data-selected]')?.closest('.overflow-hidden')?.getBoundingClientRect();
        for (const p of document.querySelectorAll('path[data-selected]')) {
            const r = p.getBoundingClientRect();
            const vis = clip ? { left: Math.max(r.left, clip.left), top: Math.max(r.top, clip.top), right: Math.min(r.right, clip.right), bottom: Math.min(r.bottom, clip.bottom) } : r;
            if (vis.right > vis.left && vis.bottom > vis.top && hits(vis)) { out.push('Mikey hint covers the played region'); break; }
        }
        for (const g of document.querySelectorAll('.glass-panel')) if (!hint.contains(g) && hits(g.getBoundingClientRect())) { out.push('Mikey hint covers a panel'); break; }
        return out;
    });
    failures.push(...hintClash.map(o => `${when}: ${o}`));
}

async function runViewport(vp, seed, failures, metrics) {
    minTap = vp.desktop ? MIN_CLICK : MIN_TAP;
    const context = await browser.newContext({
        viewport: { width: vp.width, height: vp.height },
        deviceScaleFactor: vp.desktop ? 1 : 2,
        isMobile: !vp.desktop,
        hasTouch: !vp.desktop,
        locale: 'tr-TR',
    });
    const page = await context.newPage();
    page.setDefaultTimeout(5000);
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    // React warnings (keys, state updates, nesting) and failed requests show
    // up as console errors; a clean run has none.
    // Resource failures are judged by URL below: the Google Fonts request can
    // fail on a flaky connection without anything being wrong with the game.
    page.on('console', m => {
        if (m.type() === 'error' && !m.text().startsWith('Failed to load resource')) errors.push(`console: ${m.text().slice(0, 160)}`);
    });
    page.on('requestfailed', r => { if (r.url().startsWith(base)) errors.push(`request failed: ${r.url()}`); });

    // Same start every time: Turkish and sounds off. Mikey's hints stay on
    // when the screen is held upright, where they must find a free spot (the
    // sweep checks they cover nothing); elsewhere they are muted.
    // Math.random and the clock are pinned so every run starts from the same
    // seed and lands its first crisis on the same spot; SEED picks another.
    const upright = vp.height > vp.width && vp.width < 1024;
    await page.addInitScript(({ seed, upright }) => {
        let t = seed >>> 0;
        Math.random = () => {
            t = (t + 0x6d2b79f5) | 0;
            let r = Math.imul(t ^ (t >>> 15), t | 1);
            r ^= r + Math.imul(r ^ (r >>> 7), r | 61);
            return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
        };
        Date.now = () => 1767225600000;
        try {
            localStorage.setItem('gt_sfx_muted', '1');
            if (!upright) localStorage.setItem('greenTurkiye_mikeyMuted', '1');
        } catch { /* fine */ }
    }, { seed, upright });
    await page.goto(base);
    // The menu should work the way the phone is held. If it does not, note it
    // and go through the menu turned the other way, so the game screen in this
    // orientation still gets tested (that is what a player would do).
    const play = page.getByRole('button', { name: 'Oyna', exact: true });
    await play.waitFor({ state: 'attached' });
    const menuBefore = failures.length;
    await tappable(page, play, 'menu Play button', failures);
    const turned = failures.length > menuBefore;
    if (turned) await page.setViewportSize({ width: vp.height, height: vp.width });
    await play.click();
    const country = page.getByRole('button', { name: /Türkiye/ });
    if (!turned) await tappable(page, country, 'menu country button', failures);
    await country.click();
    await page.locator('path:has(title)').first().dispatchEvent('click');
    const startButton = page.getByRole('button', { name: 'Oyunu Başlat', exact: true });
    await startButton.waitFor();
    await page.waitForTimeout(400); // the region card slides up
    if (shotDir) await page.screenshot({ path: join(shotDir, `${vp.name.replace(/\s+/g, '-')}-s${seed}-menu.png`) });
    if (!turned) await tappable(page, startButton, 'menu Start button', failures);
    await startButton.click();
    if (turned) await page.setViewportSize({ width: vp.width, height: vp.height });

    // The game screen.
    await page.getByRole('button', { name: 'Günü Bitir', exact: true }).waitFor({ state: 'attached' });
    await page.waitForTimeout(400);
    if (shotDir) await page.screenshot({ path: join(shotDir, `${vp.name.replace(/\s+/g, '-')}-s${seed}-game.png`) });

    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    if (overflow > 1) failures.push(`page scrolls sideways by ${overflow} px`);

    await sweep(page, 'day 1', failures);

    const nodes = page.locator('[data-hint="node"]');
    if (await nodes.count() === 0) failures.push('no crisis node on the map');

    // Map: how much of the screen the playing field gets (the part of it
    // that is on screen; a zoomed map reaches past the edges).
    const map = await page.locator('svg:has(path > title)').first().boundingBox();
    if (map) {
        const w = Math.max(0, Math.min(vp.width, map.x + map.width) - Math.max(0, map.x));
        const h = Math.max(0, Math.min(vp.height, map.y + map.height) - Math.max(0, map.y));
        metrics.mapArea = Math.round((w * h) / (vp.width * vp.height) * 100);
    } else metrics.mapArea = 0;
    if (metrics.mapArea < 15) failures.push(`map gets only ${metrics.mapArea}% of the screen`);

    // Open the crisis and make sure every choice can be reached and picked.
    if (await nodes.count() > 0) {
        await nodes.first().click({ force: true });
        const dialog = page.locator('[role="dialog"]').first();
        await dialog.waitFor({ timeout: 3000 }).catch(() => failures.push('crisis card did not open'));
        if (await dialog.count()) {
            const box = await dialog.boundingBox();
            if (box && (box.width > vp.width + 1)) failures.push(`crisis card ${Math.round(box.width)} px wide on a ${vp.width} px screen`);
            // Every button on the card is a choice (or, on cards that ask for a
            // prediction first, a guess); all of them must be reachable.
            const choices = dialog.locator('button');
            const n = await choices.count();
            if (n === 0) failures.push('crisis card shows no choices');
            for (let i = 0; i < n; i++) {
                await choices.nth(i).scrollIntoViewIfNeeded();
                await tappable(page, choices.nth(i), `choice ${i + 1}`, failures);
            }
            if (shotDir) await page.screenshot({ path: join(shotDir, `${vp.name.replace(/\s+/g, '-')}-s${seed}-event.png`) });
            // Guess (if asked), choose, then read the explainer and continue.
            for (let step = 0; step < 3 && await dialog.count(); step++) {
                const cont = page.getByRole('button', { name: 'Devam', exact: true });
                if (await cont.count()) {
                    await cont.scrollIntoViewIfNeeded();
                    await tappable(page, cont, 'Continue button', failures);
                    await cont.click();
                    break;
                }
                await dialog.locator('button').first().scrollIntoViewIfNeeded();
                await dialog.locator('button').first().click();
                await page.waitForTimeout(100);
            }
        }
        // End the day and close the summary: the loop goes round once.
        await page.getByRole('button', { name: 'Günü Bitir', exact: true }).click();
        const next = page.getByRole('button', { name: 'Yeni güne başla', exact: true });
        await next.waitFor({ timeout: 3000 }).catch(() => failures.push('day summary did not show'));
        if (await next.count()) {
            await next.scrollIntoViewIfNeeded();
            await tappable(page, next, 'Next day button', failures);
            await next.click();
        }
        const day = await page.getByText(/Gün 2\b/).count();
        if (!day) failures.push('day counter did not reach day 2');
        // Solving the first crisis unlocks the tax and project panels.
        await page.waitForTimeout(300);
        if (shotDir) await page.screenshot({ path: join(shotDir, `${vp.name.replace(/\s+/g, '-')}-s${seed}-day2.png`) });
        await sweep(page, 'day 2', failures);
    }

    if (errors.length) failures.push(...errors.map(e => `page error: ${e}`));
    await context.close();
}

let failed = 0;
for (const vp of VIEWPORTS) {
    const failures = [];
    const metrics = {};
    for (const seed of SEEDS) {
        const seedFailures = [];
        try {
            await runViewport(vp, seed, seedFailures, metrics);
        } catch (e) {
            // A step that cannot be done at all (a button never shows up or a
            // tap lands on something else) fails this viewport, not the whole run.
            seedFailures.push(`could not play: ${e.message.split('\n').slice(0, 3).join(' | ')}`);
        }
        failures.push(...seedFailures.map(f => `seed ${seed}: ${f}`));
    }
    const tag = failures.length ? 'FAIL' : 'ok  ';
    console.log(`${tag} ${vp.name} (${vp.width}x${vp.height}) map ${metrics.mapArea ?? '-'}%`);
    for (const f of failures) console.log(`       - ${f}`);
    if (failures.length) failed++;
}

await browser.close();
await server.close();
console.log(failed ? `mobile test: ${failed} of ${VIEWPORTS.length} viewports failed` : `mobile test: ${VIEWPORTS.length} viewports ok`);
process.exit(failed ? 1 : 0);
