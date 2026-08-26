import React, { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";

import Layout from "./Components/Layout";
import Home from "./Routers/Home";
import AddEditRecipe from "./Routers/AddEditRecipe";
import RecipeDetails from "./Routers/RecipeDetails";
import NotFound from "./Routers/NotFound";

import Recipe from "./Utilities/Recipe";

const RECIPES_STORAGE_KEY = "recipe-box-recipes";

const createInitialRecipes = () => {
  const recipes = [
    new Recipe(
      1,
      "Koshari",
      ["Rice", "Lentils", "Macaroni", "Tomato Sauce", "Fried Onions"],
      "Cook the rice, lentils, and macaroni separately. Prepare the tomato sauce and serve everything together with fried onions.",
      40,
      "Lunch",
      "Medium",
    ),

    new Recipe(
      2,
      "Pancakes",
      ["Flour", "Milk", "Eggs", "Sugar", "Butter"],
      "Mix the ingredients together and cook the pancakes on a hot pan.",
      15,
      "Breakfast",
      "Easy",
    ),

    new Recipe(
      3,
      "Chicken Pasta",
      ["Pasta", "Chicken", "Cream", "Garlic", "Parmesan"],
      "Cook the pasta and chicken, prepare the creamy sauce, then combine everything.",
      30,
      "Dinner",
      "Medium",
    ),

    new Recipe(
      4,
      "Chocolate Cake",
      ["Flour", "Cocoa Powder", "Sugar", "Eggs", "Butter", "Milk"],
      "Mix all ingredients and bake until the cake is fully cooked.",
      50,
      "Dessert",
      "Hard",
    ),
  ];

  // Favorite is needed by the interactive version.
  recipes.forEach((recipe) => {
    recipe.favorite = false;
  });

  return recipes;
};

const loadRecipes = () => {
  try {
    const storedRecipes = localStorage.getItem(RECIPES_STORAGE_KEY);

    if (!storedRecipes) {
      return createInitialRecipes();
    }

    const parsedRecipes = JSON.parse(storedRecipes);

    if (!Array.isArray(parsedRecipes)) {
      return createInitialRecipes();
    }

    return parsedRecipes.map((recipeData) => {
      const recipe = new Recipe(
        recipeData.id,
        recipeData.title,
        recipeData.ingredients,
        recipeData.instructions,
        recipeData.cookTime,
        recipeData.category,
        recipeData.difficulty ?? recipeData._difficulty,
      );

      recipe.favorite = recipeData.favorite ?? false;

      return recipe;
    });
  } catch (error) {
    console.error("Failed to load recipes from localStorage:", error);

    return createInitialRecipes();
  }
};

const App = () => {
  const [recipes, setRecipes] = useState(loadRecipes);

  useEffect(() => {
    try {
      localStorage.setItem(RECIPES_STORAGE_KEY, JSON.stringify(recipes));
    } catch (error) {
      console.error("Failed to save recipes to localStorage:", error);
    }
  }, [recipes]);

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route
          path="/"
          element={<Home recipes={recipes} setRecipes={setRecipes} />}
        />

        <Route
          path="/add-recipe"
          element={<AddEditRecipe recipes={recipes} setRecipes={setRecipes} />}
        />

        <Route
          path="/edit-recipe/:id"
          element={<AddEditRecipe recipes={recipes} setRecipes={setRecipes} />}
        />

        <Route
          path="/recipe/:id"
          element={<RecipeDetails recipes={recipes} />}
        />

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
};

export default App;
