const { chromium } = require("playwright");

(async () => {
  const browser = await chromium.launch();
  for (const [w, h] of [[1024, 768], [1280, 720], [1366, 768], [1440, 900]]) {
    const page = await browser.newPage({ viewport: { width: w, height: h } });
    await page.goto("http://localhost:3000", { waitUntil: "load", timeout: 60000 });
    await page.waitForTimeout(7000);
    const r = await page.evaluate(() => {
      const col = document.querySelector("#founder .flex.flex-col");
      const contact = document.getElementById("contact-form-section");
      return {
        founderClip: col ? col.scrollHeight - col.clientHeight : null,
        contactClip: contact ? contact.scrollHeight - contact.clientHeight : null,
      };
    });
    console.log(`${w}x${h}: founderClip=${r.founderClip} contactClip=${r.contactClip}`);
    await page.close();
  }
  await browser.close();
})();
