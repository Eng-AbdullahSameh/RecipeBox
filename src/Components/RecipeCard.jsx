import React from "react";
import {
  Clock,
  Heart,
  HeartFill,
  Pencil,
  Trash,
  Stopwatch,
  BarChart,
  Basket2,
} from "react-bootstrap-icons";
import { useNavigate } from "react-router-dom";

import "./../Styles/RecipeCard.css";

const RecipeCard = ({
  recipe,
  onEdit,
  onDelete,
  onToggleFavorite,
  onStartTimer,
}) => {
  const difficultyClass = recipe.difficulty.toLowerCase();

  const ingredientPreview = recipe.ingredients.slice(0, 4).join(" • ");

  const hasMoreIngredients = recipe.ingredients.length > 4;

  const navigate = useNavigate();

  return (
    <section
      role="button"
      className={`recipe-card difficulty-${difficultyClass}`}
      onClick={() => navigate(`/recipe/${recipe.id}`)}>
      <div className="recipe-card-top">
        <div className="recipe-card-badges">
          <span className="recipe-category-badge">
            <Basket2 size={15} />
            {recipe.category}
          </span>

          <span className="recipe-difficulty-badge">
            <span className="difficulty-dot"></span>
            {recipe.difficulty}
          </span>
        </div>

        <button
          type="button"
          className={`favorite-button ${
            recipe.favorite ? "favorite-active" : ""
          }`}
          onClick={(event) => {
            event.stopPropagation();
            onToggleFavorite(recipe.id);
          }}
          aria-label={
            recipe.favorite
              ? `Remove ${recipe.title} from favorites`
              : `Add ${recipe.title} to favorites`
          }>
          {!recipe.favorite ? (
            <Heart size={20} />
          ) : (
            <HeartFill size={20} fill="currentColor" />
          )}
        </button>
      </div>

      <h3 className="recipe-card-title">{recipe.title}</h3>

      <div className="recipe-card-meta">
        <div className="recipe-meta-item">
          <Basket2 size={19} />
          <span>{recipe.ingredients.length} ingredients</span>
        </div>

        <div className="recipe-meta-item">
          <Clock size={19} />
          <span>{recipe.cookTime} minutes</span>
        </div>

        <div className="recipe-meta-item">
          <BarChart size={19} />
          <span>{recipe.difficulty}</span>
        </div>
      </div>

      <p className="recipe-card-ingredients">
        {ingredientPreview}
        {hasMoreIngredients && " • ..."}
      </p>

      <div className="recipe-card-actions">
        <button
          type="button"
          className="recipe-action-btn timer-btn"
          onClick={(event) => {
            event.stopPropagation();
            onStartTimer(recipe.id);
          }}>
          <Stopwatch size={18} />
          <span>Start Timer</span>
        </button>

        <button
          type="button"
          className="recipe-action-btn edit-btn"
          onClick={(event) => {
            event.stopPropagation();
            onEdit(recipe.id);
          }}>
          <Pencil size={17} />
          <span>Edit</span>
        </button>

        <button
          type="button"
          className="recipe-action-btn delete-btn"
          onClick={(event) => {
            event.stopPropagation();
            onDelete(recipe.id);
          }}
        >
          <Trash size={17} />
          <span>Delete</span>
        </button>
      </div>
    </section>
  );
};

export default RecipeCard;
