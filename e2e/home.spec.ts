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
    await expect(page.getByRole('button', { name: /Design board/ })).toHaveCount(0);
    const boards = page.locator('section[aria-labelledby="work-title"]').getByRole('link', { name: /Design boards$/ });
    await expect(boards).toHaveCount(4);
    await expect(boards.filter({ hasText: 'Favorite Places' })).toHaveCount(1);
    await expect(page.getByText('This one works. Type, then use the arrow keys.')).toBeVisible();
    const ask = page.locator('section[aria-labelledby="work-title"]').getByRole('combobox');
    await ask.focus();
    await page.keyboard.type('rates');
    await page.keyboard.press('ArrowDown');
    await expect(ask).toHaveAttribute('aria-expanded', 'true');
    const { violations } = await new AxeBuilder({ page }).withTags(tags).analyze();
    expect(violations.map((v) => ({ id: v.id, targets: v.nodes.map((n) => n.target.join(' ')) }))).toEqual([]);
  });
});
