import {test,RecipeFixture} from '../fixtures'
import { expect } from "@playwright/test";
import path from "node:path";
import { RecipeCategory } from "../types/enums";
import { uniqueRecipeTitle } from "../helpers/unique-data";

const RECIPE_DETAILS_PATH_PREFIX = "/recipes/";

const testRecipe: RecipeFixture = {
  title: `Test recipe${Date.now()}`,
  description: "A tasty recipe created by an automated test",
  time: "30",
  calories: "250",
  category: RecipeCategory.Dessert,
  ingredientName: "Squid",
  ingredientAmount: "200g",
  instructions: "Mix everything together and cook for 30 minutes",
};

test.describe("Додавання рецепта", () => {
  test("успішне створення рецепта з усіма полями", async ({
    addRecipePage,
  }, testInfo) => {
    await addRecipePage.uploadPhoto(
      path.join(__dirname, "..", "data", "test-photo.png"),
    );
    await addRecipePage.fillTitle(uniqueRecipeTitle(testInfo.workerIndex));
    await addRecipePage.fillDescription("Рецепт, створений автотестом");
    await addRecipePage.fillTime("30");
    await addRecipePage.fillCalories("250");
    await addRecipePage.selectCategory(RecipeCategory.Dessert);
    await addRecipePage.addIngredient("Squid", "200g");
    await addRecipePage.fillInstructions(
      "Змішати інгредієнти й готувати 30 хвилин",
    );

    await expect(addRecipePage.ingredientRows).toHaveCount(1);
    await addRecipePage.submit();

    await expect(addRecipePage.successToast).toBeVisible();
  });
});
