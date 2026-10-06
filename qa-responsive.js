const { chromium } = require("playwright");

const viewports = [
  [320, 800], [375, 812], [425, 900],
  [768, 1024], [1024, 768],
  [1280, 720], [1366, 768], [1440, 900], [1920, 1080],
];

(async () => {
  const browser = await chromium.launch();
  for (const [w, h] of viewports) {
    const page = await browser.newPage({ viewport: { width: w, height: h } });
    const errors = [];
    page.on("pageerror", (e) => errors.push("PAGEERROR " + e.message.slice(0, 120)));
    page.on("console", (m) => { if (m.type() === "error") errors.push("CONSOLE " + m.text().slice(0, 120)); });
    try {
      await page.goto("http://localhost:3000", { waitUntil: "load", timeout: 60000 });
      await page.waitForTimeout(7000); // let splash finish

      const r = await page.evaluate(() => {
        const out = { clipped: [], sections: {}, errorsInside: [] };
        const vw = window.innerWidth, vh = window.innerHeight;
        out.hOverflow = document.documentElement.scrollWidth - vw;
        out.bodyH = document.body.scrollHeight;

        // containers hiding content vertically or horizontally
        document.querySelectorAll("body *").forEach((el) => {
          const cs = getComputedStyle(el);
          const clipY = (cs.overflowY === "hidden" || cs.overflowY === "clip") && el.scrollHeight > el.clientHeight + 12;
          if (clipY) out.clipped.push(`${el.tagName}#${el.id || el.className?.toString().slice(0, 60)} hiddenY=${el.scrollHeight - el.clientHeight}`);
        });

        // elements bleeding past viewport horizontally (not inside a horizontal scroller)
        document.querySelectorAll("body *").forEach((el) => {
          const rect = el.getBoundingClientRect();
          if (rect.width === 0) return;
          if (rect.right > vw + 4 || rect.left < -4) {
            let p = el.parentElement, scrollable = false;
            while (p) {
              const ps = getComputedStyle(p);
              if (p.scrollWidth > p.clientWidth + 4 && (ps.overflowX === "auto" || ps.overflowX === "scroll")) { scrollable = true; break; }
              p = p.parentElement;
            }
            if (!scrollable) {
              const tag = `${el.tagName}${el.id ? "#" + el.id : ""}.${(el.className?.toString() || "").split(" ").slice(0, 2).join(".")}`;
              out.errorsInside.push(`${tag} right=${Math.round(rect.right - vw)} left=${Math.round(rect.left)}`);
            }
          }
        });

        ["hero-section", "about", "business", "social", "philosophy", "founder", "gallery", "contact-form-section"].forEach((id) => {
          const el = document.getElementById(id);
          out.sections[id] = el ? { h: Math.round(el.offsetHeight) } : "MISSING";
        });

        // story lines count
        out.storyLines = document.querySelectorAll(".story-line").length;
        return out;
      });

      // resize test: change width, wait, recount story lines + errors
      const r2 = await (async () => {
        await page.setViewportSize({ width: w === 1280 ? 1000 : w + 140, height: h });
        await page.waitForTimeout(1200);
        return page.evaluate(() => ({ storyLines: document.querySelectorAll(".story-line").length, hOverflow: document.documentElement.scrollWidth - window.innerWidth }));
      })();

      console.log(`\n=== ${w}x${h} ===`);
      console.log(`hOverflow: ${r.hOverflow}px | bodyH: ${r.bodyH}px | storyLines: ${r.storyLines} -> afterResize: ${r2.storyLines}, hOverflow2: ${r2.hOverflow}`);
      console.log("sections:", JSON.stringify(r.sections));
      if (r.clipped.length) console.log("CLIPPED:", r.clipped.slice(0, 8));
      if (r.errorsInside.length) console.log("BLEEDING:", r.errorsInside.slice(0, 8));
      if (errors.length) console.log("ERRORS:", [...new Set(errors)].slice(0, 6));
      if (!r.clipped.length && !r.errorsInside.length && !errors.length && r.hOverflow <= 1) console.log("CLEAN");
    } catch (e) {
      console.log(`=== ${w}x${h} FAILED: ${e.message.slice(0, 150)}`);
    }
    await page.close();
  }
  await browser.close();
})();
