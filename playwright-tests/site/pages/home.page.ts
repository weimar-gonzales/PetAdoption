import type { Locator, Page } from '@playwright/test';
import { homePageData, type HomePageExpectedValues } from '@data/home.data.js';
import { BasePage } from '@pages/BasePage.js';

export class HomePage extends BasePage {
  constructor(page: Page, private readonly expected: HomePageExpectedValues = homePageData.expected) {
    super(page);
  }

  get documentTitle(): Locator {
    return this.currentPage.locator('title');
  }

  get heroHeading(): Locator {
    return this.currentPage.getByRole('heading', { name: this.expected.heroHeading });
  }

  get browseLink(): Locator {
    return this.currentPage.getByRole('link', { name: this.expected.browseLink });
  }

  get petsListingHeading(): Locator {
    return this.currentPage.getByRole('heading', { name: this.expected.petsListingHeading });
  }

  get findAPetForm(): Locator {
    return this.currentPage.getByRole('form', { name: this.expected.findAPetForm });
  }

  get petDialog(): Locator {
    return this.currentPage.getByRole('dialog');
  }

  get loginHeading(): Locator {
    return this.currentPage.getByRole('heading', { name: this.expected.loginHeading });
  }

  async goto(): Promise<void> {
    await this.navigate('/');
  }

  petCard(name: string): Locator {
    return this.currentPage.locator('.pet-card').filter({
      has: this.currentPage.getByRole('heading', { name }),
    });
  }

  async openPetProfile(name: string): Promise<void> {
    await this.petCard(name).getByRole('button', { name: `View ${name}'s profile` }).click();
  }

  async applyToAdopt(name: string): Promise<void> {
    await this.petDialog.getByRole('button', { name: `Apply to adopt ${name}` }).click();
  }
}
