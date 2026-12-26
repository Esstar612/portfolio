import AxeBuilder from '@axe-core/playwright';
import { expect, test } from './fixtures';

const tags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];

test.describe('home', () => {
  test('claim demo works from the keyboard and announces the total', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    const demo = page.getByRole('group', { name: 'Tap what you had' });
    const total = demo.locator('[aria-live="polite"]');
    await expect(total).toContainText('$54.13');
    const burrata = demo.getByRole('checkbox', { name: /Burrata/ });
    await burrata.focus();
    await page.keyboard.press('Space');
    await expect(burrata).toBeChecked();
    await expect(total).toContainText('Food $60.00');
    await expect(demo).toContainText('Together: $177.85, the exact bill.');
  });

  test('lens reorders selected work and design views pass axe', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    const work = page.locator('section[aria-labelledby="work-title"] article h3');
    await expect(work).toHaveText(['Tali', 'AlgoDojo', 'The Newspaper', 'Clause Review']);
    const lens = page.getByRole('group', { name: 'Show first' });
    await lens.getByRole('button', { name: 'AI and data' }).click();
    await expect(lens.getByRole('button', { name: 'AI and data' })).toHaveAttribute('aria-pressed', 'true');
    await expect(work).toHaveText(['Clause Review', 'The Newspaper', 'Favorite Places', 'Tali']);

    await page.getByRole('button', { name: 'Show design notes' }).click();
    await expect(page.getByText('Total is announced, not just shown')).toBeVisible();
    for (const group of await page.getByRole('group', { name: /shipped screen or design board/ }).all()) {
      await group.getByRole('button', { name: 'Design board' }).click();
    }
    await expect(page.getByRole('img', { name: /^Design board: / })).toHaveCount(5);
    const { violations } = await new AxeBuilder({ page }).withTags(tags).analyze();
    expect(violations.map((v) => ({ id: v.id, targets: v.nodes.map((n) => n.target.join(' ')) }))).toEqual([]);
  });
});
