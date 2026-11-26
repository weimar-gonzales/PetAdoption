import { expect, test } from '@fixtures';
import { homePageData } from '@data/home.data.js';

test.describe('Signed-out adoption', () => {
  test('TC1 requires sign-in before applying to adopt Luna', { tag: '@smoke' }, async ({ homePage }) => {
    const { expected } = homePageData;

    await test.step('Open the public home page', async () => {
      await homePage.goto();
      await expect(homePage.currentPage).toHaveURL(/\/$/);
    });

    await test.step('Open Luna profile while signed out', async () => {
      await expect(homePage.petCard(expected.petName)).toBeVisible();
      await expect(homePage.loginHeading).not.toBeVisible();
      await homePage.openPetProfile(expected.petName);
      await expect(homePage.petDialog).toBeVisible();
    });

    await test.step('Apply to adopt and verify the sign-in gate', async () => {
      await homePage.applyToAdopt(expected.petName);
      await expect(homePage.currentPage).toHaveURL(/\/#login$/);
      await expect(homePage.loginHeading).toBeVisible();
    });
  });
});
