import AxeBuilder from '@axe-core/playwright';
import type { Page } from '@playwright/test';
import { expect, test } from './fixtures';

async function expectNoAxeViolations(page: Page) {
  const { violations } = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
    .analyze();
  expect(violations.map((v) => ({ id: v.id, targets: v.nodes.map((n) => n.target.join(' ')) }))).toEqual([]);
}

for (const colorScheme of ['dark', 'light'] as const) {
  test.describe(colorScheme, () => {
    test.use({ colorScheme });

    test('work ranking: each role puts its own project first', async ({ page }) => {
      await page.goto('/projects', { waitUntil: 'networkidle' });
      const group = page.getByRole('group', { name: 'Show first' });
      const firstCard = page.locator('.cards.rank > .card').first().getByRole('heading', { level: 2 });
      const expected = { 'Full stack': 'Tali', 'Forward deployed': 'Tali', 'Front end': 'AlgoDojo', 'Back end': 'AlgoDojo', 'AI and data': 'Clause Review' };
      for (const [role, title] of Object.entries(expected)) {
        const button = group.getByRole('button', { name: role });
        await button.focus();
        await page.keyboard.press('Enter');
        await expect(button).toHaveAttribute('aria-pressed', 'true');
        await expect(group.locator('[aria-pressed="true"]')).toHaveCount(1);
        await expect(firstCard).toHaveText(title);
        await expect(page.locator('.cards.rank > .card')).toHaveCount(11);
        await expectNoAxeViolations(page);
      }
    });

    test('contact form: empty submit announces errors and focuses the first field', async ({ page }) => {
      await page.goto('/contact', { waitUntil: 'networkidle' });
      await page.getByRole('button', { name: 'Send Message' }).click();
      const name = page.getByLabel('Your name');
      await expect(name).toBeFocused();
      await expect(name).toHaveAttribute('aria-invalid', 'true');
      await expect(name).toHaveAccessibleDescription('Enter your name.');
      await expect(page.locator('form').getByRole('alert')).toHaveText('Check the highlighted fields.');
      await page.getByLabel('Your email').fill('not-an-email');
      await page.getByRole('button', { name: 'Send Message' }).click();
      await expect(page.getByLabel('Your email')).toHaveAccessibleDescription('Enter an email address like name@example.com.');
      await expectNoAxeViolations(page);
    });

    test('contact form: a sent message moves focus to the confirmation', async ({ page }) => {
      let body: unknown;
      await page.route('**/api/contact', async (route) => {
        body = route.request().postDataJSON();
        await route.fulfill({ status: 200, json: { success: true } });
      });
      await page.goto('/contact', { waitUntil: 'networkidle' });
      await page.getByLabel('Your name').fill(' Ada ');
      await page.getByLabel('Your email').fill('ada@example.com');
      await page.getByLabel('Your message').fill('Hello');
      await page.getByRole('button', { name: 'Send Message' }).click();
      await expect(page.getByText('Message sent')).toBeFocused();
      expect(body).toEqual({ name: 'Ada', email: 'ada@example.com', message: 'Hello', company: '' });
      await expectNoAxeViolations(page);
      await page.getByRole('button', { name: 'Write another' }).click();
      await expect(page.getByLabel('Your name')).toBeVisible();
    });

    test('contact form: a server error is announced', async ({ page }) => {
      await page.route('**/api/contact', (route) => route.fulfill({ status: 503, json: { error: 'Email delivery isn’t configured yet.' } }));
      await page.goto('/contact', { waitUntil: 'networkidle' });
      await page.getByLabel('Your name').fill('Ada');
      await page.getByLabel('Your email').fill('ada@example.com');
      await page.getByLabel('Your message').fill('Hello');
      await page.getByRole('button', { name: 'Send Message' }).click();
      await expect(page.locator('form').getByRole('alert')).toHaveText('Email delivery isn’t configured yet.');
    });
  });
}
