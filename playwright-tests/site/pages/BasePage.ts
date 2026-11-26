import type { Page } from '@playwright/test';

export class BasePage {
  constructor(protected readonly page: Page) {}

  get currentPage(): Page {
    return this.page;
  }

  async navigate(path: string): Promise<void> {
    await this.page.goto(path);
  }
}
