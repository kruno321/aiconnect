// Escape clears the answer even after the visitor has erased the query by hand.
import { expect, test } from '@playwright/test';
import { playGateway, signedIn, SITE_KEY } from './playedGateway.ts';

test('Escape dismisses a search result after the query has been erased', async ({ page, context }) => {
  await playGateway(context, { active: true });
  await signedIn(page);
  await page.goto(`/?module=search&siteKey=${SITE_KEY}`);
  const field = page.locator('.aic-search-input');
  await field.fill('A calm book');
  await field.press('Enter');
  await expect(page.locator('.aic-answer')).toHaveText('Try Piranesi.');
  await field.fill('');
  await expect(page.locator('.aic-search-clear')).toBeVisible();
  await field.press('Escape');
  await expect(page.locator('.aic-search-result')).toHaveCount(0);
  await expect(page.locator('.aic-search-clear')).toHaveCount(0);
  await expect(field).toBeFocused();
});
