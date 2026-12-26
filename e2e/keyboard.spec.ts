import type { Locator } from '@playwright/test';
import { expect, test } from './fixtures';

async function expectVisibleFocusRing(target: Locator) {
  await expect(target).toBeFocused();
  const ring = await target.evaluate((el) => {
    const style = getComputedStyle(el);
    const act = getComputedStyle(document.documentElement).getPropertyValue('--act').trim();
    const probe = document.createElement('span');
    probe.style.color = act;
    document.body.append(probe);
    const actRgb = getComputedStyle(probe).color;
    probe.remove();
    return {
      style: style.outlineStyle,
      width: parseFloat(style.outlineWidth),
      offset: parseFloat(style.outlineOffset),
      matchesAct: style.outlineColor === actRgb,
    };
  });
  expect(ring).toEqual({ style: 'solid', width: 3, offset: 3, matchesAct: true });
}

for (const colorScheme of ['dark', 'light'] as const) {
  test.describe(colorScheme, () => {
    test.use({ colorScheme });

    test('first Tab reaches a visible skip link that moves focus to main', async ({ page }) => {
      await page.goto('/', { waitUntil: 'networkidle' });
      await page.keyboard.press('Tab');
      const skip = page.getByRole('link', { name: 'Skip to the main content' });
      await expect(skip).toBeVisible();
      await expectVisibleFocusRing(skip);
      await page.keyboard.press('Enter');
      await expect(page.locator('main')).toBeFocused();
    });

    test('primary button shows a focus ring in the action colour', async ({ page }) => {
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

test.describe('header navigation', () => {
  test('marks the current page with aria-current and an underline', async ({ page }) => {
    await page.goto('/about', { waitUntil: 'networkidle' });
    const nav = page.getByRole('navigation', { name: 'Main' });
    const current = nav.getByRole('link', { name: 'About' });
    await expect(current).toHaveAttribute('aria-current', 'page');
    await expect(current).toHaveCSS('text-decoration-line', 'underline');
    await expect(nav.locator('[aria-current="page"]')).toHaveCount(1);
  });
});

test.describe('phone menu', () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test('Menu opens with focus on the first link, Escape closes and returns focus', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    const toggle = page.getByRole('button', { name: 'Menu' });
    const menu = page.locator('#site-menu');
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(toggle).toHaveAttribute('aria-controls', 'site-menu');
    await expect(menu).toBeHidden();

    await toggle.focus();
    await page.keyboard.press('Enter');
    const close = page.getByRole('button', { name: 'Close' });
    await expect(close).toHaveAttribute('aria-expanded', 'true');
    const links = menu.getByRole('link');
    await expect(links.first()).toBeFocused();
    for (const link of await links.all()) {
      const box = await link.boundingBox();
      expect(box?.height).toBeGreaterThanOrEqual(56);
    }

    await page.keyboard.press('Escape');
    await expect(menu).toBeHidden();
    await expect(page.getByRole('button', { name: 'Menu' })).toBeFocused();
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  });

  test('closed menu links are not in the Tab order', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    const menuLinks = page.locator('#site-menu a');
    for (let i = 0; i < 6; i++) {
      await page.keyboard.press('Tab');
      expect(await menuLinks.evaluateAll((els) => els.includes(document.activeElement as HTMLAnchorElement))).toBe(false);
    }
  });

  test('Close button closes the menu and keeps focus on it', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.getByRole('button', { name: 'Menu' }).click();
    await page.getByRole('button', { name: 'Close' }).click();
    await expect(page.locator('#site-menu')).toBeHidden();
    await expect(page.getByRole('button', { name: 'Menu' })).toBeFocused();
  });
});

test.describe('design boards', () => {
  test('board buttons and Next work from the keyboard and update the shown board', async ({ page }) => {
    await page.goto('/design', { waitUntil: 'networkidle' });
    const picker = page.getByRole('region', { name: /boards$/ });
    const second = picker.getByRole('button', { name: 'Remind' });
    await second.focus();
    await expectVisibleFocusRing(second);
    await page.keyboard.press('Enter');
    await expect(second).toHaveAttribute('aria-pressed', 'true');
    await expect(picker.getByRole('heading', { level: 2, name: 'Remind' })).toBeVisible();

    const next = picker.getByRole('button', { name: 'Next board' });
    await next.focus();
    await page.keyboard.press('Space');
    await expect(picker.getByRole('button', { name: 'Claim' })).toHaveAttribute('aria-pressed', 'true');
    await expect(picker.getByRole('heading', { level: 2, name: 'Claim' })).toBeVisible();
  });
});
