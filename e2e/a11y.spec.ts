import AxeBuilder from '@axe-core/playwright';
import { expect, routes, test } from './fixtures';

const viewports = [
  { width: 390, height: 844 },
  { width: 1440, height: 900 },
];

for (const colorScheme of ['dark', 'light'] as const) {
  for (const viewport of viewports) {
    test.describe(`${colorScheme} ${viewport.width}px`, () => {
      test.use({ colorScheme, viewport });

      for (const route of routes) {
        test(`axe ${route}`, async ({ page }) => {
          await page.goto(route, { waitUntil: 'networkidle' });
          await expect(page.locator('html')).toHaveClass(new RegExp(colorScheme));
          await expect(page.locator('[data-entering]')).toHaveCount(0, { timeout: 10_000 });
          await page.evaluate(() => Promise.all(document.getAnimations().map((animation) => animation.finished)));
          const { violations } = await new AxeBuilder({ page })
            .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
            .analyze();
          expect(
            violations.map((v) => ({ id: v.id, targets: v.nodes.map((n) => n.target.join(' ')) })),
          ).toEqual([]);
        });
      }
    });
  }
}

for (const colorScheme of ['dark', 'light'] as const) {
  test.describe(`${colorScheme} case study states`, () => {
    test.use({ colorScheme, viewport: { width: 1440, height: 900 } });

    for (const route of ['/projects/tali', '/projects/algodojo', '/projects/the-newspaper']) {
      test(`axe ${route} with every fold open and the board views shown`, async ({ page }) => {
        await page.goto(route, { waitUntil: 'networkidle' });
        await page.evaluate(() => document.querySelectorAll('details').forEach((d) => d.setAttribute('open', '')));
        for (const toggle of await page.getByRole('button', { name: 'Design board' }).all()) await toggle.click();
        if (route === '/projects/the-newspaper') {
          await page.getByRole('combobox').focus();
          await page.keyboard.press('ArrowDown');
        }
        const { violations } = await new AxeBuilder({ page })
          .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
          .analyze();
        expect(violations.map((v) => ({ id: v.id, targets: v.nodes.map((n) => n.target.join(' ')) }))).toEqual([]);
      });
    }
  });
}
