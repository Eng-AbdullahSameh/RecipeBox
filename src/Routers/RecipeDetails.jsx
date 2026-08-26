import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Clock,
  Heart,
  Pencil,
  Basket2,
  BarChart,
} from "react-bootstrap-icons";

import "./../Styles/RecipeDetails.css";

const RecipeDetails = ({ recipes }) => {
  const navigate = useNavigate();
  const { id } = useParams();

  const recipe = recipes.find((item) => item.id === Number(id));

  if (!recipe) {
    return (
      <main className="recipe-details-page">
        <div className="container">
          <div className="recipe-not-found">
            <h1>Recipe Not Found</h1>

            <p>We couldn't find the recipe you're looking for.</p>

            <button
              type="button"
              className="details-back-btn"
              onClick={() => navigate("/")}>
              <ArrowLeft size={17} />
              Back to Recipes
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main
      className={`recipe-details-page difficulty-${recipe.difficulty.toLowerCase()}`}>
      <div className="container">
        <button
          type="button"
          className="details-back-btn"
          onClick={() => navigate("/")}>
          <ArrowLeft size={17} />
          Back to Recipes
        </button>

        <section className="recipe-details-card">
          <div className="recipe-details-header">
            <div className="recipe-details-badges">
              <span className="recipe-category-badge">
                <Basket2 size={15} />
                {recipe.category}
              </span>

              <span className="recipe-difficulty-badge">
                <span className="difficulty-dot"></span>
                {recipe.difficulty}
              </span>
            </div>

            {recipe.favorite && (
              <div className="recipe-favorite-indicator">
                <Heart size={19} fill="currentColor" />
                Favorite
              </div>
            )}
          </div>

          <h1 className="recipe-details-title">{recipe.title}</h1>

          <div className="recipe-details-meta">
            <div className="details-meta-item">
              <Basket2 size={20} />

              <div>
                <span>Ingredients</span>
                <strong>{recipe.ingredients.length}</strong>
              </div>
            </div>

            <div className="details-meta-item">
              <Clock size={20} />

              <div>
                <span>Cooking Time</span>
                <strong>{recipe.cookTime} minutes</strong>
              </div>
            </div>

            <div className="details-meta-item">
              <BarChart size={20} />

              <div>
                <span>Difficulty</span>
                <strong>{recipe.difficulty}</strong>
              </div>
            </div>
          </div>

          <section className="recipe-details-section">
            <h2>Ingredients</h2>

            <ul className="ingredients-list">
              {recipe.ingredients.map((ingredient, index) => (
                <li key={index}>
                  <strong>( {index + 1} )</strong> {ingredient}
                </li>
              ))}
            </ul>
          </section>

          <section className="recipe-details-section">
            <h2>Cooking Instructions</h2>

            <p className="recipe-instructions">{recipe.instructions}</p>
          </section>

          <div className="recipe-details-actions">
            <button
              type="button"
              className="details-edit-btn"
              onClick={() => navigate(`/edit-recipe/${recipe.id}`)}>
              <Pencil size={17} />
              Edit Recipe
            </button>
          </div>
        </section>
      </div>
    </main>
  );
};

export default RecipeDetails;
