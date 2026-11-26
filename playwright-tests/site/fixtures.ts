import { test as base, expect } from '@playwright/test';
import { homePageData } from '@site/data/home.data.js';
import { HomePage } from '@site/pages/home.page.js';

type SiteFixtures = {
  homePage: HomePage;
};

export const test = base.extend<SiteFixtures>({
  homePage: async ({ page }, use) => {
    await use(new HomePage(page, homePageData.expected));
  },
});

export { expect };
