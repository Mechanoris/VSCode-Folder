const form = document.getElementById("recipeForm");
const list = document.getElementById("recipeList");
const nameInput = document.getElementById("recipeName");
const descInput = document.getElementById("recipeDescription");

// Sample recipes to start with
const initialRecipes = [
  {
    name: "Chocolate Chip Cookies",
    description: "Soft, chewy, and loaded with melty chocolate chips.",
  },
  {
    name: "Mediterranean Quinoa Salad",
    description: "Light, fresh, and packed with veggies, feta, and herbs.",
  },
  {
    name: "Avocado Toast",
    description: "Crispy bread topped with creamy avocado, lemon, and chili flakes.",
  },
];

let recipes = [...initialRecipes];

function renderRecipes() {
  list.innerHTML = "";

  if (recipes.length === 0) {
    list.innerHTML = `<li class="recipe-item">
      <p class="recipe-desc" style="text-align:center; color: rgba(255,255,255,0.6);">
        No recipes yet — add one using the form above.
      </p>
    </li>`;
    return;
  }

  recipes.forEach((recipe, index) => {
    const item = document.createElement("li");
    item.className = "recipe-item";
    item.innerHTML = `
      <div class="recipe-header">
        <div>
          <h3 class="recipe-title">${escapeHtml(recipe.name)}</h3>
          <p class="recipe-desc">${escapeHtml(recipe.description)}</p>
        </div>
        <button class="delete-btn" type="button" data-index="${index}">Delete</button>
      </div>
    `;

    item.querySelector(".delete-btn").addEventListener("click", () => {
      deleteRecipe(index);
    });

    list.appendChild(item);
  });
}

function addRecipe(name, description) {
  recipes.unshift({ name, description });
  renderRecipes();
}

function deleteRecipe(index) {
  recipes.splice(index, 1);
  renderRecipes();
}

function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = nameInput.value.trim();
  const description = descInput.value.trim();
  if (!name || !description) return;

  addRecipe(name, description);
  form.reset();
  nameInput.focus();
});

renderRecipes();