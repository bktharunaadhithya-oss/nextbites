
import { Suspense } from "react";
import { getRecipe, recipes } from "../../data/recipes";
import { notFound } from "next/navigation";

// Pre-build a page for every recipe.
export function generateStaticParams() {
  return recipes.map((recipe) => ({
    id: String(recipe.id),
  }));
}

async function RecipeContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const recipe = getRecipe(id);

  if (!recipe) {
    notFound();
  }

  return (
    <main>
      <h1>
        {recipe.emoji} {recipe.title}
      </h1>

      <p>⏱️ {recipe.minutes} minutes</p>
      <p>Difficulty: {recipe.difficulty}</p>
      <p>Cuisine: {recipe.cuisine}</p>

      <h2>Ingredients</h2>
      <ul>
        {recipe.ingredients.map((ingredient, index) => (
          <li key={index}>{ingredient}</li>
        ))}
      </ul>

      <h2>Preparation Steps</h2>
      <ol>
        {recipe.steps.map((step, index) => (
          <li key={index}>{step}</li>
        ))}
      </ol>
    </main>
  );
}

export default function RecipeDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<p>Loading recipe...</p>}>
      <RecipeContent params={params} />
    </Suspense>
  );
}

