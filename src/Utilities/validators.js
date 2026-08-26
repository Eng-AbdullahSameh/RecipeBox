export const recipeTitleRegex = /^[A-Za-z0-9À-ÿ][A-Za-z0-9À-ÿ\s'&-]{1,49}$/;

export const cookingTimeRegex = /^\d+$/;

export const isValidRecipeTitle = (title) => {
  return recipeTitleRegex.test(title.trim());
};

export const isValidCookingTime = (cookTime) => {
  return cookingTimeRegex.test(cookTime.trim());
};
