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
          await page.evaluate(() => document.getAnimations().forEach((animation) => animation.finish()));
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
