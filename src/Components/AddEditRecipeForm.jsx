import React, { useEffect, useState } from "react";
import { Button } from "react-bootstrap";
import { Check2, X } from "react-bootstrap-icons";

import {
  isValidRecipeTitle,
  isValidCookingTime,
} from "../Utilities/validators";

import "./../Styles/AddEditRecipeForm.css";

const AddEditRecipeForm = ({ initialRecipe = null, onSubmit, onCancel }) => {
  const [title, setTitle] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [instructions, setInstructions] = useState("");
  const [cookTime, setCookTime] = useState("");
  const [category, setCategory] = useState("");
  const [difficulty, setDifficulty] = useState("Easy");

  const [errors, setErrors] = useState({
    title: "",
    ingredients: "",
    instructions: "",
    cookTime: "",
    category: "",
  });

  useEffect(() => {
    if (!initialRecipe) {
      return;
    }

    setTitle(initialRecipe.title);

    setIngredients(initialRecipe.ingredients.join(", "));

    setInstructions(initialRecipe.instructions);

    setCookTime(initialRecipe.cookTime);

    setCategory(initialRecipe.category);

    setDifficulty(initialRecipe.difficulty);
  }, [initialRecipe]);

  const handleTitleChange = (event) => {
    const value = event.target.value;

    setTitle(value);

    if (!value.trim()) {
      setErrors((previous) => ({
        ...previous,
        title: "Recipe title is required.",
      }));

      return;
    }

    if (!isValidRecipeTitle(value)) {
      setErrors((previous) => ({
        ...previous,
        title: "Title must contain only letters, numbers, and spaces.",
      }));

      return;
    }

    setErrors((previous) => ({
      ...previous,
      title: "",
    }));
  };

  const handleCookTimeChange = (event) => {
    const value = event.target.value;

    setCookTime(value);

    if (!value.trim()) {
      setErrors((previous) => ({
        ...previous,
        cookTime: "Cooking time is required.",
      }));

      return;
    }

    if (!isValidCookingTime(value)) {
      setErrors((previous) => ({
        ...previous,
        cookTime: "Enter a valid cooking time, cooking time must be a numeric value.",
      }));

      return;
    }

    setErrors((previous) => ({
      ...previous,
      cookTime: "",
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const titleIsValid = title.trim() !== "" && isValidRecipeTitle(title);

    const cookTimeIsValid =
      cookTime.toString().trim() !== "" &&
      isValidCookingTime(cookTime.toString());

    const ingredientsAreValid = ingredients.trim() !== "";
    const instructionsAreValid = instructions.trim() !== "";
    const categoryIsValid = category !== "";

    const newErrors = {
      title: titleIsValid ? "" : "Please enter a valid recipe title.",
      ingredients: ingredientsAreValid ? "" : "Ingredients are required.",
      instructions: instructionsAreValid
        ? ""
        : "Cooking instructions are required.",
      cookTime: cookTimeIsValid ? "" : "Please enter a valid cooking time.",
      category: categoryIsValid ? "" : "Category is required.",
    };

    setErrors(newErrors);

    if (
      !titleIsValid ||
      !ingredientsAreValid ||
      !instructionsAreValid ||
      !cookTimeIsValid ||
      !categoryIsValid
    ) {
      return;
    }

    const recipeData = {
      title: title.trim(),

      ingredients: ingredients
        .split(",")
        .map((ingredient) => ingredient.trim())
        .filter((ingredient) => ingredient !== ""),

      instructions: instructions.trim(),

      cookTime: Number(cookTime.toString().trim()),

      category,

      difficulty,
    };

    onSubmit(recipeData);
  };

  return (
    <form className="recipe-form" onSubmit={handleSubmit}>
      <div className="recipe-form-group">
        <label htmlFor="recipe-title">Recipe Title</label>

        <input
          id="recipe-title"
          type="text"
          value={title}
          onChange={handleTitleChange}
          placeholder="e.g. Spaghetti Carbonara"
          className={errors.title ? "form-control is-invalid" : "form-control"}
        />

        {errors.title && <div className="validation-error">{errors.title}</div>}
      </div>

      <div className="recipe-form-group">
        <label htmlFor="recipe-ingredients">Ingredients</label>

        <textarea
          id="recipe-ingredients"
          value={ingredients}
          onChange={(event) => setIngredients(event.target.value)}
          placeholder="Flour, Milk, Eggs, Sugar"
          rows="4"
          className={
            errors.ingredients ? "form-control is-invalid" : "form-control"
          }
        />

        <small>Separate ingredients with commas.</small>

        {errors.ingredients && (
          <div className="validation-error">{errors.ingredients}</div>
        )}
      </div>

      <div className="recipe-form-group">
        <label htmlFor="recipe-instructions">Cooking Instructions</label>

        <textarea
          id="recipe-instructions"
          value={instructions}
          onChange={(event) => setInstructions(event.target.value)}
          placeholder="Describe the cooking steps..."
          rows="6"
          className={
            errors.instructions ? "form-control is-invalid" : "form-control"
          }
        />

        {errors.instructions && (
          <div className="validation-error">{errors.instructions}</div>
        )}
      </div>

      <div className="recipe-form-group">
        <label htmlFor="recipe-cook-time">Cooking Time</label>

        <input
          id="recipe-cook-time"
          type="text"
          value={cookTime}
          onChange={handleCookTimeChange}
          placeholder="e.g. 30"
          className={
            errors.cookTime ? "form-control is-invalid" : "form-control"
          }
        />

        {errors.cookTime && (
          <div className="validation-error">{errors.cookTime}</div>
        )}
      </div>

      <div className="recipe-form-group">
        <label htmlFor="recipe-category">Category</label>

        <select
          id="recipe-category"
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          className={
            errors.category ? "form-select is-invalid" : "form-select"
          }>
          <option value="">Select a category</option>

          <option value="Breakfast">Breakfast</option>

          <option value="Lunch">Lunch</option>

          <option value="Dinner">Dinner</option>

          <option value="Snacks">Snacks</option>

          <option value="Dessert">Dessert</option>

          <option value="Drinks">Drinks</option>

          <option value="Salads">Salads</option>

          <option value="Soups">Soups</option>
        </select>

        {errors.category && (
          <div className="validation-error">{errors.category}</div>
        )}
      </div>

      <div className="recipe-form-group">
        <label htmlFor="recipe-difficulty">Difficulty</label>

        <select
          id="recipe-difficulty"
          value={difficulty}
          onChange={(event) => setDifficulty(event.target.value)}
          className="form-select">
          <option value="Easy">Easy</option>
          <option value="Medium">Medium</option>
          <option value="Hard">Hard</option>
        </select>
      </div>

      <div className="recipe-form-actions">
        <Button type="submit" className="save-recipe-btn">
          <Check2 size={18} />
          {initialRecipe ? "Save Changes" : "Add Recipe"}
        </Button>

        <Button type="button" className="cancel-recipe-btn" onClick={onCancel}>
          <X size={18} />
          Cancel
        </Button>
      </div>
    </form>
  );
};

export default AddEditRecipeForm;
