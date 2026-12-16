# 🍳 Recipe Box

A modern recipe management application built with React and JavaScript as my Level 3 DECI final project.

Recipe Box allows users to create, edit, delete, search, filter, favorite, and manage their personal collection of recipes.

All recipe data is stored locally in the browser using the Web Storage API (`localStorage`), so recipes remain available after refreshing the page or reopening the browser.

---

## ✨ Features

- Create new recipes
- Edit existing recipes
- Delete recipes with confirmation
- Mark recipes as favorites
- Search recipes by title
- Filter recipes by category
- Filter recipes by difficulty
- View detailed recipe information
- Start a cooking countdown timer
- Persist recipes using `localStorage`
- Navigate between pages using React Router
- Custom 404 page
- Empty-state handling
- Recipe title validation
- Cooking-time validation
- Responsive user interface

---

## 🛠️ Technologies Used

- React
- JavaScript (ES6+)
- JSX
- React Router
- React-Bootstrap
- Bootstrap
- Bootstrap Icons
- HTML5
- CSS3
- Vite
- Browser Web Storage API (`localStorage`)

---

## 📚 DECI Concepts Used

This project combines the JavaScript and React concepts covered throughout Level 3.

### JavaScript

- Classes and constructors
- Objects
- Getters and setters
- Regular expressions
- Array methods:
  - `map()`
  - `filter()`
  - `reduce()`
- `try / catch / finally`
- Custom errors
- Browser `localStorage`

### React

- Functional components
- JSX
- Props
- `useState`
- `useEffect`
- Controlled form inputs
- Conditional rendering
- State sharing between components
- Event handling

### React Router

- Multiple routes
- Dynamic routes
- Shared Layout
- Navigation without full-page reloads
- Catch-all 404 route

---

## 🧩 Application Routes

| Route | Purpose |
|---|---|
| `/` | Display all recipes |
| `/add-recipe` | Add a new recipe |
| `/recipe/:id` | View recipe details |
| `/edit-recipe/:id` | Edit an existing recipe |
| `*` | Custom 404 page |

---

## 📁 Project Structure

```text
src/
├── Components/
│   ├── AddEditRecipeForm.jsx
│   ├── Header.jsx
│   ├── Layout.jsx
│   └── RecipeCard.jsx
│
├── Routers/
│   ├── AddEditRecipe.jsx
│   ├── Home.jsx
│   └── RecipeDetails.jsx
│
├── Utilities/
│   ├── Recipe.js
│   ├── helpers.js
│   └── validators.js
│
├── Styles/
│   ├── AddEditRecipeForm.css
│   ├── Header.css
│   ├── Home.css
│   ├── RecipeCard.css
│   └── RecipeDetails.css
│
├── App.jsx
└── main.jsx
```

---

## 🚀 Getting Started

### 1. Clone the repository

git clone https://github.com/Eng-AbdullahSameh/recipe-box

### 2. Navigate to the project

cd "Recipe Box"

### 3. Install dependencies

npm install

### 4. Start the development server

npm run dev

---

## 🔮 Future Improvements

The current version represents the required DECI project implementation.

Future portfolio improvements may include:

- Enhanced visual design
- Dark mode
- Improved cooking timer interface
- More advanced recipe discovery
- Additional recipe organization features
- Improved animations and micro-interactions