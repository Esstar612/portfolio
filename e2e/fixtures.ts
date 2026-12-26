import { test as base, expect } from '@playwright/test';
import { boardProjects } from '../src/data/design-boards';
import { getAllProjectSlugs } from '../src/data/projects';

export const designRoutes = boardProjects.map((project) => `/design/${project.slug}`);

export const routes = ['/', '/projects', '/design', ...designRoutes, '/about', '/contact', ...getAllProjectSlugs().map((slug) => `/projects/${slug}`)];

export const test = base.extend({
  context: async ({ context }, use) => {
    await context.addInitScript(() => {
      try {
        localStorage.setItem('portfolio-owner', '1');
      } catch {}
    });
    await context.route(/_vercel\/(insights|speed-insights)|va\.vercel-scripts\.com/, (route) => route.abort());
    await use(context);
  },
});

export { expect };
