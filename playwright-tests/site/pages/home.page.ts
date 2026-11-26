import { expect, type Locator, type Page } from '@playwright/test';
import type { HomePageExpectedValues } from '@site/data/home.data.js';

export class HomePage {
  readonly page: Page;
  readonly documentTitle: Locator;
  readonly heroHeading: Locator;
  readonly browseLink: Locator;
  readonly petsListingHeading: Locator;
  readonly findAPetForm: Locator;

  constructor(page: Page, expected: HomePageExpectedValues) {
    this.page = page;
    this.documentTitle = page.locator('title');
    this.heroHeading = page.getByRole('heading', { name: expected.heroHeading });
    this.browseLink = page.getByRole('link', { name: expected.browseLink });
    this.petsListingHeading = page.getByRole('heading', { name: expected.petsListingHeading });
    this.findAPetForm = page.getByRole('form', { name: expected.findAPetForm });
  }

  async goto() {
    await this.page.goto('/');
    await expect(this.page).toHaveURL('/');
  }

  petCard(name: string): Locator {
    return this.page.locator('.pet-card').filter({
      has: this.page.getByRole('heading', { name }),
    });
  }
}
