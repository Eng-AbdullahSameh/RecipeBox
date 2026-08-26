export class InvalidRecipeError extends Error {
  constructor(message) {
    super(message);
    this.name = "InvalidRecipeError";
  }
}

export const searchRecipes = (recipes, searchTerm) => {
  try {
    if (!Array.isArray(recipes)) {
      throw new InvalidRecipeError("Recipes must be provided as an array.");
    }

    if (typeof searchTerm !== "string") {
      throw new InvalidRecipeError("Search term must be a string.");
    }

    const term = searchTerm.trim().toLowerCase();

    return recipes.filter((recipe) =>
      recipe.title.toLowerCase().includes(term),
    );
  } catch (error) {
    console.error("Search error:", error);

    throw error;
  } finally {
    console.log("Search operation completed.");
  }
};

export const filterByCategory = (recipes, category) => {
  try {
    if (!Array.isArray(recipes)) {
      throw new InvalidRecipeError("Recipes must be provided as an array.");
    }

    if (typeof category !== "string") {
      throw new InvalidRecipeError("Category must be a string.");
    }

    if (category === "All") {
      return recipes;
    }

    return recipes.filter((recipe) => recipe.category === category);
  } catch (error) {
    console.error("Category filter error:", error);

    throw error;
  } finally {
    console.log("Category filtering completed.");
  }
};

export const filterByDifficulty = (recipes, difficulty) => {
  try {
    if (!Array.isArray(recipes)) {
      throw new InvalidRecipeError("Recipes must be provided as an array.");
    }

    if (typeof difficulty !== "string") {
      throw new InvalidRecipeError("Difficulty must be a string.");
    }

    if (difficulty === "All") {
      return recipes;
    }

    return recipes.filter((recipe) => recipe.difficulty === difficulty);
  } catch (error) {
    console.error("Difficulty filter error:", error);

    throw error;
  } finally {
    console.log("Difficulty filtering completed.");
  }
};

export const getIngredientCounts = (recipes) => {
  try {
    if (!Array.isArray(recipes)) {
      throw new InvalidRecipeError("Recipes must be provided as an array.");
    }

    return recipes.map((recipe) => recipe.ingredients.length);
  } catch (error) {
    console.error("Ingredient count error:", error);

    throw error;
  } finally {
    console.log("Ingredient count operation completed.");
  }
};

export const countRecipesByCategory = (recipes) => {
  try {
    if (!Array.isArray(recipes)) {
      throw new InvalidRecipeError("Recipes must be provided as an array.");
    }

    return recipes.reduce((result, recipe) => {
      const category = recipe.category;

      result[category] = (result[category] || 0) + 1;

      return result;
    }, {});
  } catch (error) {
    console.error("Category count error:", error);

    throw error;
  } finally {
    console.log("Category count operation completed.");
  }
};
