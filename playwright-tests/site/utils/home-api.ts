import type { Page } from '@playwright/test';
import { homePageData } from '@data/home.data.js';

export async function installHomeApiMocks(page: Page): Promise<void> {
  const { authMe, pets, routes } = homePageData;

  await page.route(routes.authMe, (route) => route.fulfill({
    status: authMe.status,
    contentType: authMe.contentType,
    body: JSON.stringify(authMe.body),
  }));
  await page.route(routes.pets, async (route) => {
    const requestPath = new URL(route.request().url()).pathname;
    if (requestPath !== '/api/pets') {
      await route.fallback();
      return;
    }

    await route.fulfill({
      status: pets.status,
      contentType: pets.contentType,
      body: JSON.stringify(pets.body),
    });
  });
}
