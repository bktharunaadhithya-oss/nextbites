import { recipes } from "./data/recipes";
import RecipeCard from "./components/RecipeCard";

export default function Home() {
  return (
    <main className="home">
      <h1>Discover Delicious Recipes 🍽️</h1>
      <p>Explore delicious recipes from around the world.
        Find your next favorite dish and learn how to make it at home.
      </p>

      <div className="recipe-grid">
        {recipes.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </div>
    </main>
  );
}
