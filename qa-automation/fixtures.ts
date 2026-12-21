import { RecipeCategory } from "./types/enums";
import { test as base,expect, type Page } from "@playwright/test";
import { AddRecipePage } from "./pageObjects/AddRecipePage";
import path from "node:path";

type Fixtures = {
  authenticatedPage: Page;
  addRecipePage: AddRecipePage;
};
export const test = base.extend<Fixtures>({
  authenticatedPage: async ({ browser }, use) => {
    const context = await browser.newContext({
      storageState: path.join(__dirname, "playwright/.auth/user.json"),
    });
    const page = await context.newPage();
    await page.goto("/");
    await expect(page.getByRole("link", { name: "Add recipe" })).toBeVisible();

    await use(page);
    await context.close();
  },

  addRecipePage: async ({ authenticatedPage }, use) => {
    const addRecipePage = new AddRecipePage(authenticatedPage);
    await addRecipePage.open();

    await use(addRecipePage);
  },
});
export interface RecipeFixture {
  readonly title: string;
  readonly description: string;
  readonly time: string;
  readonly calories: string;
  readonly category: RecipeCategory;
  readonly ingredientName: string;
  readonly ingredientAmount: string;
  readonly instructions: string;
}
