import { test as base, expect } from '@playwright/test';
import { homePageData } from '@data/home.data.js';
import { HomePage } from '@pages/home.page.js';
import { installHomeApiMocks } from '@utils/home-api.js';

type SiteFixtures = {
  homePage: HomePage;
};

export const test = base.extend<SiteFixtures>({
  homePage: async ({ page }, use) => {
    await installHomeApiMocks(page);
    await use(new HomePage(page, homePageData.expected));
  },
});

export { expect };
