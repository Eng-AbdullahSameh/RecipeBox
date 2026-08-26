import React, { useEffect, useState } from "react";
import Recipe from "../Utilities/Recipe";
import RecipeCard from "../Components/RecipeCard";
import { useNavigate } from "react-router-dom";
import {
  searchRecipes,
  filterByCategory,
  filterByDifficulty,
} from "../Utilities/helpers";
import "./../Styles/Home.css";

export default function Home({ recipes, setRecipes }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedDifficulty, setSelectedDifficulty] = useState("All");

  const [timerRecipeId, setTimerRecipeId] = useState(null);
  const [remainingSeconds, setRemainingSeconds] = useState(0);

  const navigate = useNavigate();

  const handleDelete = (recipeId) => {
    const recipe = recipes.find((item) => item.id === recipeId);

    if (!recipe) {
      return;
    }

    const confirmed = window.confirm(
      `Are you sure you want to delete "${recipe.title}"?`,
    );

    if (!confirmed) {
      return;
    }

    setRecipes((previousRecipes) =>
      previousRecipes.filter((item) => item.id !== recipeId),
    );
  };

  const handleEdit = (recipeId) => {
    navigate(`/edit-recipe/${recipeId}`);
  };

  const handleToggleFavorite = (recipeId) => {
    setRecipes((previousRecipes) =>
      previousRecipes.map((recipe) => {
        if (recipe.id !== recipeId) {
          return recipe;
        }

        const updatedRecipe = new Recipe(
          recipe.id,
          recipe.title,
          recipe.ingredients,
          recipe.instructions,
          recipe.cookTime,
          recipe.category,
          recipe.difficulty,
        );

        updatedRecipe.favorite = !recipe.favorite;

        return updatedRecipe;
      }),
    );
  };

  let filteredRecipes = recipes;

  try {
    filteredRecipes = searchRecipes(filteredRecipes, searchTerm);

    filteredRecipes = filterByCategory(filteredRecipes, selectedCategory);

    filteredRecipes = filterByDifficulty(filteredRecipes, selectedDifficulty);
  } catch (error) {
    console.error("Unable to filter recipes:", error);

    filteredRecipes = [];
  }

  const handleStartTimer = (recipeId) => {
    const recipe = recipes.find((item) => item.id === recipeId);

    if (!recipe) {
      return;
    }

    const seconds = recipe.cookTime * 60;

    if (seconds <= 0) {
      alert("Invalid cooking time.");
      return;
    }

    setTimerRecipeId(recipeId);
    setRemainingSeconds(seconds);
  };

  useEffect(() => {
    if (timerRecipeId === null) {
      return;
    }

    const timer = setInterval(() => {
      setRemainingSeconds((previousSeconds) => {
        if (previousSeconds <= 1) {
          clearInterval(timer);

          setTimerRecipeId(null);

          alert("Cooking time is up! 🍳");

          return 0;
        }

        return previousSeconds - 1;
      });
    }, 1000);

    return () => {
      clearInterval(timer);
    };
  }, [timerRecipeId]);

  return (
    <main className="py-5">
      <div className="container">
        <div className="mb-4">
          <h1>Recipe Box</h1>
          <p>Discover something delicious to cook today.</p>
        </div>

        {timerRecipeId !== null && (
          <div className="active-timer">
            <div>
              <span className="active-timer-label">Cooking Timer</span>

              <strong>
                {recipes.find((recipe) => recipe.id === timerRecipeId)?.title}
              </strong>
            </div>

            <div className="timer-display">
              {Math.floor(remainingSeconds / 60)
                .toString()
                .padStart(2, "0")}
              :{(remainingSeconds % 60).toString().padStart(2, "0")}
            </div>
          </div>
        )}

        <div className="recipe-filters">
          <div className="search-wrapper">
            <input
              type="text"
              className="form-control"
              placeholder="Search recipes..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </div>

          <div className="select-wrapper">
            <select
              className="form-select"
              value={selectedCategory}
              onChange={(event) => setSelectedCategory(event.target.value)}>
              <option value="All">All Categories</option>

              <option value="Breakfast">Breakfast</option>

              <option value="Lunch">Lunch</option>

              <option value="Dinner">Dinner</option>

              <option value="Snacks">Snacks</option>

              <option value="Dessert">Dessert</option>

              <option value="Drinks">Drinks</option>

              <option value="Salads">Salads</option>

              <option value="Soups">Soups</option>
            </select>
          </div>

          <div className="select-wrapper">
            <select
              className="form-select"
              value={selectedDifficulty}
              onChange={(event) => setSelectedDifficulty(event.target.value)}>
              <option value="All">All Difficulties</option>

              <option value="Easy">Easy</option>

              <option value="Medium">Medium</option>

              <option value="Hard">Hard</option>
            </select>
          </div>
        </div>
        {filteredRecipes.length === 0 ? (
          <div className="empty-recipes">
            {recipes.length === 0 ? (
              <>
                <h3>Your Recipe Box is empty</h3>
                <p>Add your first recipe and start building your collection.</p>
              </>
            ) : (
              <>
                <h3>No recipes found</h3>
                <p>Try changing your search or filters.</p>
              </>
            )}
          </div>
        ) : (
          <div className="row g-4">
            {filteredRecipes.map((recipe) => (
              <div className="col-12 col-md-6 col-lg-4" key={recipe.id}>
                <RecipeCard
                  recipe={recipe}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                  onToggleFavorite={handleToggleFavorite}
                  onStartTimer={handleStartTimer}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
