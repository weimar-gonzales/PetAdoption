import { expect, test } from '@fixtures';
import { homePageData } from '@data/home.data.js';

test.describe('Public home', () => {
  test('TC0 shows the public home and pet listing', { tag: '@smoke' }, async ({ homePage }) => {
    const { expected } = homePageData;

    await test.step('Open the public home page', async () => {
      await homePage.goto();
      await expect(homePage.currentPage).toHaveURL(/\/$/);
    });

    await test.step('Verify the public home content', async () => {
      await expect(homePage.currentPage).toHaveTitle(expected.documentTitle);
      await expect(homePage.heroHeading).toBeVisible();
      await expect(homePage.browseLink).toBeVisible();
      await expect(homePage.petsListingHeading).toBeVisible();
      await expect(homePage.findAPetForm).toBeVisible();
      await expect(homePage.petCard(expected.petName)).toBeVisible();
    });
  });
});
