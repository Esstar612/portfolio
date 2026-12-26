import AxeBuilder from '@axe-core/playwright';
import type { Locator } from '@playwright/test';
import { boardProjects } from '../src/data/design-boards';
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

test.describe('case studies', () => {
  test('the Ask demo is a keyboard combobox', async ({ page }) => {
    await page.goto('/projects/the-newspaper', { waitUntil: 'networkidle' });
    const box = page.getByRole('combobox', { name: 'Search headlines or ask a question' });
    await page.locator('body').click({ position: { x: 1, y: 1 } });
    await page.keyboard.press('/');
    await expect(box).toBeFocused();
    await expect(box).toHaveAttribute('aria-expanded', 'true');
    const listbox = page.getByRole('listbox', { name: 'Ask, or jump to an article' });
    const options = listbox.getByRole('option');
    await expect(options.first()).toHaveAttribute('aria-selected', 'true');
    await expect(box).toHaveAttribute('aria-activedescendant', (await options.first().getAttribute('id')) ?? '');

    await page.keyboard.press('ArrowDown');
    await expect(options.nth(1)).toHaveAttribute('aria-selected', 'true');
    await expect(box).toHaveAttribute('aria-activedescendant', (await options.nth(1).getAttribute('id')) ?? '');
    await page.keyboard.press('ArrowUp');
    await expect(options.first()).toHaveAttribute('aria-selected', 'true');

    await page.keyboard.press('Escape');
    await expect(box).toHaveAttribute('aria-expanded', 'false');
    await expect(box).not.toHaveAttribute('aria-activedescendant');
    await expect(box).toBeFocused();

    await page.keyboard.press('ArrowDown');
    await expect(options.first()).toHaveAttribute('aria-selected', 'true');
    await page.keyboard.press('Enter');
    await expect(box).toHaveAttribute('aria-expanded', 'false');
    await expect(page.locator('.ask-res')).toContainText('The coverage doesn’t say what the tax issue was.');
  });

  test('the contents mark the section in view', async ({ page }) => {
    await page.goto('/projects/tali', { waitUntil: 'networkidle' });
    const toc = page.getByRole('navigation', { name: 'On this page' });
    await expect(toc.getByRole('link', { name: 'The problem' })).toHaveAttribute('aria-current', 'true');
    await toc.getByRole('link', { name: 'Measured' }).focus();
    await page.keyboard.press('Enter');
    await expect(toc.getByRole('link', { name: 'Measured' })).toHaveAttribute('aria-current', 'true');
    await expect(toc.locator('[aria-current]')).toHaveCount(1);
  });

  test('folds open from the keyboard', async ({ page }) => {
    await page.goto('/projects/algodojo', { waitUntil: 'networkidle' });
    const fold = page.locator('details.fold').first();
    await fold.locator('summary').focus();
    await page.keyboard.press('Enter');
    await expect(fold).toHaveAttribute('open', '');
  });

  test.describe('reduced motion', () => {
    test.use({ reducedMotion: 'reduce' });

    test('the scan demo jumps to the end', async ({ page }) => {
      await page.goto('/projects/tali', { waitUntil: 'networkidle' });
      await page.getByRole('button', { name: 'Play both screens' }).click();
      await expect(page.getByText('Finished at 13.5 seconds')).toBeVisible();
      await expect(page.getByText('Everything read')).toBeVisible();
    });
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
    await expect(picker.getByRole('button', { name: 'Share first' })).toHaveAttribute('aria-pressed', 'true');
    await expect(picker.getByRole('heading', { level: 2, name: 'Share first' })).toBeVisible();
  });

  test('project tabs work from the keyboard, update the URL and keep the scroll position', async ({ page }) => {
    await page.goto('/design', { waitUntil: 'networkidle' });
    const tabs = page.getByRole('navigation', { name: 'Show boards from' });
    await expect(tabs.getByRole('link', { name: 'All' })).toHaveAttribute('aria-current', 'page');
    const expected = [
      ['AlgoDojo', '/design/algodojo', 'Look and feel'],
      ['Favorite Places', '/design/favorite-places', 'A plan from your places'],
      ['The Newspaper', '/design/the-newspaper', 'The Ask box'],
      ['Clause Review', '/design/clause-review', 'A flagged clause'],
      ['Mommy’s Heart', '/design/mommys-heart', 'Case page'],
      ['Tali', '/design/tali', 'The scan screen'],
      ['All', '/design', 'The scan screen'],
    ];
    await tabs.scrollIntoViewIfNeeded();
    for (const [name, path, first] of expected) {
      const tab = tabs.getByRole('link', { name, exact: true });
      await tab.focus();
      await expectVisibleFocusRing(tab);
      const before = await page.evaluate(() => window.scrollY);
      await page.keyboard.press('Enter');
      await expect(page).toHaveURL(new RegExp(`${path}$`));
      await expect(tabs.getByRole('link', { name, exact: true })).toHaveAttribute('aria-current', 'page');
      await expect(tabs.locator('[aria-current="page"]')).toHaveCount(1);
      await expect(page.getByRole('region', { name: /boards$/ }).getByRole('heading', { level: 2 })).toHaveText(first);
      expect(Math.abs((await page.evaluate(() => window.scrollY)) - before)).toBeLessThan(40);
    }
  });

  test('the Larger toggle works from the keyboard and passes axe', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/design/algodojo', { waitUntil: 'networkidle' });
    const toggle = page.getByRole('button', { name: 'Larger' });
    await toggle.focus();
    await expectVisibleFocusRing(toggle);
    await expect(toggle).toHaveAttribute('aria-pressed', 'false');
    await page.keyboard.press('Space');
    const smaller = page.getByRole('button', { name: 'Smaller' });
    await expect(smaller).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('.view.big')).toHaveCount(1);
    const { violations } = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
      .analyze();
    expect(violations.map((v) => ({ id: v.id, targets: v.nodes.map((n) => n.target.join(' ')) }))).toEqual([]);
    await page.keyboard.press('Enter');
    await expect(page.getByRole('button', { name: 'Larger' })).toHaveAttribute('aria-pressed', 'false');
    await expect(page.locator('.view.big')).toHaveCount(0);
  });

  test('the Larger toggle is hidden for phone-only boards', async ({ page }) => {
    await page.goto('/design/tali', { waitUntil: 'networkidle' });
    await expect(page.getByRole('button', { name: 'Larger' })).toHaveCount(0);
  });

  const boardLinks: { from: string; name: RegExp; to: string }[] = [
    { from: '/', name: /^Tali: Design boards$/, to: '/design/tali' },
    { from: '/', name: /^AlgoDojo: Design boards$/, to: '/design/algodojo' },
    { from: '/', name: /^The Newspaper: Design boards$/, to: '/design/the-newspaper' },
    { from: '/', name: /^Clause Review: Design boards$/, to: '/design/clause-review' },
    { from: '/', name: /^Mommy’s Heart: Boards$/, to: '/design/mommys-heart' },
    { from: '/', name: /^Favorite Places: Boards$/, to: '/design/favorite-places' },
    { from: '/projects', name: /^Tali: Boards$/, to: '/design/tali' },
    { from: '/projects', name: /^AlgoDojo: Boards$/, to: '/design/algodojo' },
    { from: '/projects', name: /^The Newspaper: Boards$/, to: '/design/the-newspaper' },
    { from: '/projects', name: /^Clause Review: Boards$/, to: '/design/clause-review' },
    { from: '/projects', name: /^Favorite Places: Boards$/, to: '/design/favorite-places' },
    { from: '/projects', name: /^Mommy’s Heart: Boards$/, to: '/design/mommys-heart' },
    { from: '/projects/tali', name: /^Design boards$/, to: '/design/tali' },
    { from: '/projects/algodojo', name: /^Design boards$/, to: '/design/algodojo' },
    { from: '/projects/the-newspaper', name: /^Design boards$/, to: '/design/the-newspaper' },
    { from: '/projects/clause-review', name: /^Design boards$/, to: '/design/clause-review' },
    { from: '/projects/favorite-places', name: /^Design boards$/, to: '/design/favorite-places' },
    { from: '/about', name: /^Design boards$/, to: '/design/mommys-heart' },
  ];

  for (const link of boardLinks) {
    test(`${link.from} ${link.name.source} opens ${link.to}`, async ({ page }) => {
      await page.goto(link.from, { waitUntil: 'networkidle' });
      const target = page.locator('main').getByRole('link', { name: link.name });
      await expect(target).toHaveCount(1);
      await target.focus();
      await page.keyboard.press('Enter');
      await expect(page).toHaveURL(new RegExp(`${link.to}$`));
      const tab = boardProjects.find((project) => link.to.endsWith(project.slug));
      await expect(page.getByRole('navigation', { name: 'Show boards from' }).getByRole('link', { name: tab?.name, exact: true })).toHaveAttribute('aria-current', 'page');
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    });
  }

  test('a project view works without JavaScript', async ({ browser, baseURL }) => {
    const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
    const page = await context.newPage();
    await page.goto('/design/mommys-heart', { waitUntil: 'domcontentloaded' });
    await expect(page.getByRole('heading', { level: 2, name: 'Case page' })).toBeVisible();
    await expect(page.getByRole('heading', { level: 2, name: /From asking for help/ })).toBeVisible();
    await page.goto('/design', { waitUntil: 'domcontentloaded' });
    await expect(page.getByRole('heading', { level: 2, name: 'The scan screen' })).toBeVisible();
    await context.close();
  });
});
