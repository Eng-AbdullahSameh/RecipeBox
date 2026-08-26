import React from "react";
import { useNavigate, useParams } from "react-router-dom";

import AddEditRecipeForm from "../Components/AddEditRecipeForm";
import Recipe from "../Utilities/Recipe";

const AddEditRecipe = ({ recipes, setRecipes }) => {
  const navigate = useNavigate();
  const { id } = useParams();

  const isEditing = Boolean(id);

  const existingRecipe = isEditing
    ? recipes.find((recipe) => recipe.id === Number(id))
    : null;

  /*
   * ==========================================
   * ADD / EDIT
   * ==========================================
   */

  const handleSubmit = (recipeData) => {
    if (isEditing) {
      setRecipes((previousRecipes) =>
        previousRecipes.map((recipe) => {
          if (recipe.id !== Number(id)) {
            return recipe;
          }

          const updatedRecipe = new Recipe(
            recipe.id,
            recipeData.title,
            recipeData.ingredients,
            recipeData.instructions,
            recipeData.cookTime,
            recipeData.category,
            recipeData.difficulty,
          );

          updatedRecipe.favorite = recipe.favorite;

          return updatedRecipe;
        }),
      );
    } else {
      const newRecipe = new Recipe(
        Date.now(),
        recipeData.title,
        recipeData.ingredients,
        recipeData.instructions,
        recipeData.cookTime,
        recipeData.category,
        recipeData.difficulty,
      );

      newRecipe.favorite = false;

      setRecipes((previousRecipes) => [...previousRecipes, newRecipe]);
    }

    navigate("/");
  };

  /*
   * ==========================================
   * INVALID RECIPE ID
   * ==========================================
   */

  if (isEditing && !existingRecipe) {
    return (
      <main className="container py-5">
        <h1>Recipe Not Found</h1>

        <button type="button" onClick={() => navigate("/")}>
          Back to Recipes
        </button>
      </main>
    );
  }

  return (
    <main className="container py-5">
      <div className="mb-4">
        <h1>{isEditing ? "Edit Recipe" : "Add a New Recipe"}</h1>

        <p>
          {isEditing
            ? "Update your recipe details."
            : "Add something delicious to your Recipe Box."}
        </p>
      </div>

      <AddEditRecipeForm
        initialRecipe={existingRecipe}
        onSubmit={handleSubmit}
        onCancel={() => navigate("/")}
      />
    </main>
  );
};

export default AddEditRecipe;
