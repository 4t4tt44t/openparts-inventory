import { expect, test } from '@playwright/test';
import { readFile } from 'node:fs/promises';

const sample = 'location,name,category,value,rating,quantity,notes\nDEMO-TEST,電阻,電阻,4700Ω,1W,2,"<img src=x onerror=alert(1)>"';

test('desktop: search, category, clear, resistor bands and theme operate', async ({ page }) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('#count')).toHaveText('6');
  await page.locator('#query').fill('4.7千歐姆');
  await expect(page.locator('#count')).toHaveText('1');
  await expect(page.locator('#results')).toContainText('DEMO-01');
  await page.locator('#clear').click();
  await page.locator('#category').selectOption('電容');
  await expect(page.locator('#count')).toHaveText('1');
  await page.locator('#clear').click();
  await expect(page.locator('#count')).toHaveText('6');
  await expect(page.locator('#decoded')).toHaveText('4.7kΩ ±5%');
  await page.locator('#lookup').click();
  await expect(page.locator('#count')).toHaveText('1');
  await page.locator('#band-count').selectOption('5');
  await expect(page.locator('#bands select')).toHaveCount(5);
  await page.locator('#theme').click();
  await expect(page.locator('html')).toHaveClass(/dark/);
  await expect(page.locator('#theme')).toHaveAttribute('aria-pressed', 'true');
  await page.locator('#theme').click();
  await expect(page.locator('#theme')).toHaveAttribute('aria-pressed', 'false');
  expect(errors).toEqual([]);
});

test('CSV: local import, inert untrusted text, failure rollback, download and reset', async ({ page }) => {
  await page.goto('/');
  await page.locator('#file').setInputFiles({ name: 'synthetic.csv', mimeType: 'text/csv', buffer: Buffer.from(sample) });
  await expect(page.locator('#count')).toHaveText('1');
  await expect(page.locator('#results')).toContainText('DEMO-TEST');
  await expect(page.locator('#results')).toContainText('<img src=x onerror=alert(1)>');
  await expect(page.locator('#results img')).toHaveCount(0);
  await page.locator('#file').setInputFiles({ name: 'invalid.csv', mimeType: 'text/csv', buffer: Buffer.from('bad,headers\n1,2') });
  await expect(page.locator('#status')).toContainText('匯入失敗');
  await expect(page.locator('#count')).toHaveText('1');
  const [download] = await Promise.all([page.waitForEvent('download'), page.locator('#export').click()]);
  expect(download.suggestedFilename()).toBe('inventory-local.csv');
  expect(await readFile(await download.path(), 'utf8')).toContain('DEMO-TEST');
  await page.locator('#reset').click();
  await expect(page.locator('#count')).toHaveText('6');
  await expect(page.locator('#results')).not.toContainText('DEMO-TEST');
});

test('mobile: responsive layout and interactable search at 320px and 390px', async ({ page }) => {
  for (const width of [320, 390]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto('/');
    await expect(page.locator('#count')).toHaveText('6');
    const dimensions = await page.evaluate(() => ({ pageWidth: document.documentElement.scrollWidth, viewport: window.innerWidth }));
    expect(dimensions.pageWidth, `page must fit ${width}px viewport`).toBeLessThanOrEqual(dimensions.viewport);
    await page.locator('#query').fill('電感');
    await expect(page.locator('#count')).toHaveText('1');
    await expect(page.locator('#results')).toContainText('DEMO-05');
    await page.locator('#clear').click();
    await expect(page.locator('#count')).toHaveText('6');
  }
});
