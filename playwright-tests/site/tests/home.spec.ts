import { expect, test } from '@fixtures';
import { homePageData } from '@site/data/home.data.js';

test.describe('Public home', () => {
  test('shows the public home and pet listing', async ({ homePage }) => {
    const { authMe, expected, pets, routes } = homePageData;

    await homePage.page.route(routes.authMe, (route) => route.fulfill({
      status: authMe.status,
      contentType: authMe.contentType,
      body: JSON.stringify(authMe.body),
    }));
    await homePage.page.route(routes.pets, (route) => route.fulfill({
      status: pets.status,
      contentType: pets.contentType,
      body: JSON.stringify(pets.body),
    }));

    await homePage.goto();

    await expect(homePage.page).toHaveTitle(expected.documentTitle);
    await expect(homePage.heroHeading).toBeVisible();
    await expect(homePage.browseLink).toBeVisible();
    await expect(homePage.petsListingHeading).toBeVisible();
    await expect(homePage.findAPetForm).toBeVisible();
    await expect(homePage.petCard(expected.petName)).toBeVisible();
  });

  test('requires sign-in before applying to adopt Luna', async ({ homePage }) => {
    const { authMe, expected, pets, routes } = homePageData;

    await homePage.page.route(routes.authMe, (route) => route.fulfill({
      status: authMe.status,
      contentType: authMe.contentType,
      body: JSON.stringify(authMe.body),
    }));
    await homePage.page.route(routes.pets, (route) => route.fulfill({
      status: pets.status,
      contentType: pets.contentType,
      body: JSON.stringify(pets.body),
    }));

    await homePage.goto();

    await expect(homePage.petCard(expected.petName)).toBeVisible();
    await expect(homePage.loginHeading).not.toBeVisible();
    await homePage.openPetProfile(expected.petName);
    await homePage.applyToAdopt(expected.petName);

    await expect(homePage.page).toHaveURL(/\/#login$/);
    await expect(homePage.loginHeading).toBeVisible();
  });
});
