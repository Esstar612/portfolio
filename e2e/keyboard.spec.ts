import type { Locator } from '@playwright/test';
import { expect, test } from './fixtures';

async function expectVisibleFocusRing(target: Locator) {
  await expect(target).toBeFocused();
  const ring = await target.evaluate((el) => {
    const style = getComputedStyle(el);
    const accent = getComputedStyle(document.documentElement).getPropertyValue('--color-accent').trim();
    const probe = document.createElement('span');
    probe.style.color = accent;
    document.body.append(probe);
    const accentRgb = getComputedStyle(probe).color;
    probe.remove();
    return { style: style.outlineStyle, width: parseFloat(style.outlineWidth), matchesAccent: style.outlineColor === accentRgb };
  });
  expect(ring).toEqual({ style: 'solid', width: 2, matchesAccent: true });
}

for (const colorScheme of ['dark', 'light'] as const) {
  test.describe(colorScheme, () => {
    test.use({ colorScheme });

    test('first Tab reaches a visible skip link that moves focus to main', async ({ page }) => {
      await page.goto('/', { waitUntil: 'networkidle' });
      await page.keyboard.press('Tab');
      const skip = page.getByRole('link', { name: 'Skip to content' });
      await expect(skip).toBeVisible();
      await expectVisibleFocusRing(skip);
      await page.keyboard.press('Enter');
      await expect(page.locator('main')).toBeFocused();
    });

    test('primary button shows a focus ring in the accent colour', async ({ page }) => {
      await page.goto('/', { waitUntil: 'networkidle' });
      const primary = page.locator('main').getByRole('link', { name: 'View my work' });
      for (let i = 0; i < 30; i++) {
        await page.keyboard.press('Tab');
        if (await primary.evaluate((el) => el === document.activeElement)) break;
      }
      await expectVisibleFocusRing(primary);
    });
  });
}

test.describe('mobile menu', () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test('opens with focus inside and Escape returns focus to the toggle', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    const toggle = page.getByRole('button', { name: 'Toggle menu' });
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await toggle.focus();
    await page.keyboard.press('Enter');
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    const menu = page.locator('#mobile-menu');
    await expect(menu.getByRole('link').first()).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(menu).toHaveCount(0);
    await expect(toggle).toBeFocused();
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  });
});
