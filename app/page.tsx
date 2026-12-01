
import { recipes } from "./data/recipes";
import RecipeGrid from "./components/RecipeGrid";

export default function Home() {
  return (
    <main>
      <h1>Welcome to NextBites!</h1>
      <p>Discover delicious recipes from around the world.</p>

      <RecipeGrid recipes={recipes} />
    </main>
  );
}
