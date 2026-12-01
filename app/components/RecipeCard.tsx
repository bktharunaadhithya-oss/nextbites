
import Link from "next/link";
import { Recipe } from "../data/recipes";

export default function RecipeCard({ recipe }: { recipe: Recipe }) {
  return (
    <Link href={`/recipe/${recipe.id}`} className="recipe-card">
      <div className="recipe-emoji">{recipe.emoji}</div>
      <h2>{recipe.title}</h2>
      <p>⏱️ {recipe.minutes} minutes</p>
      <p>Difficulty: {recipe.difficulty}</p>
      <p>Cuisine: {recipe.cuisine}</p>
    </Link>
  );
}
