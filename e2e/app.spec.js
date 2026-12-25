const { test, expect } = require('@playwright/test');
let errors;
test.beforeEach(async ({ page }) => { errors = []; page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); }); await page.goto('/'); });
test.afterEach(() => { expect(errors).toEqual([]); });
for (const width of [320, 390, 768, 1280]) test(`no sideways scroll at ${width}px`, async ({ page }) => {
  await page.setViewportSize({ width, height: 800 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
});

test('makes an invoice, switches to IGST, saves files', async ({ page }) => {
  await page.locator('#sName').fill('Test Traders');
  await page.getByLabel('Item / service').fill('Website design');
  await page.getByLabel('Rate').fill('1000');
  await expect(page.locator('#pTotals')).toContainText('1,180.00');
  await expect(page.locator('#pTotals')).toContainText('SGST');
  await page.locator('#bState').selectOption('18');
  await expect(page.locator('#pTotals')).toContainText('IGST');
  await page.locator('#sGst').fill('bad');
  await expect(page.locator('#gstWarn')).toContainText('GSTIN');
  for (const [button, ext] of [['#csvBtn', '.csv'], ['#saveBtn', '.json']]) {
    const [file] = await Promise.all([page.waitForEvent('download'), page.locator(button).click()]);
    expect(file.suggestedFilename()).toContain(ext);
  }
});
test('typed HTML stays text', async ({ page }) => {
  await page.getByLabel('Item / service').fill('<img src=x onerror=alert(1)>');
  expect(await page.locator('#inv img').count()).toBe(0);
});
