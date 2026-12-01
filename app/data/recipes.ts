
export type Recipe = {
  id: number;
  title: string;
  emoji: string;
  minutes: number;
  difficulty: string;
  cuisine: string;
  ingredients: string[];
  steps: string[];
};

export const recipes: Recipe[] = [
  {
    id: 1,
    title: "Margherita Pizza",
    emoji: "🍕",
    minutes: 25,
    difficulty: "Easy",
    cuisine: "Italian",
    ingredients: ["Pizza base", "Tomato sauce", "Mozzarella cheese", "Basil leaves"],
    steps: [
      "Spread tomato sauce over the pizza base.",
      "Add mozzarella cheese.",
      "Bake until the crust is golden.",
      "Add fresh basil leaves and serve."
    ]
  },
  {
    id: 2,
    title: "Chicken Biryani",
    emoji: "🍛",
    minutes: 45,
    difficulty: "Medium",
    cuisine: "Indian",
    ingredients: ["Chicken", "Basmati rice", "Onions", "Yogurt", "Biryani spices"],
    steps: [
      "Marinate chicken with yogurt and spices.",
      "Cook onions until golden.",
      "Add chicken and cook until done.",
      "Layer with rice and steam until ready."
    ]
  },
  {
    id: 3,
    title: "Sushi",
    emoji: "🍣",
    minutes: 35,
    difficulty: "Hard",
    cuisine: "Japanese",
    ingredients: ["Sushi rice", "Nori sheets", "Cucumber", "Avocado"],
    steps: [
      "Cook and season the sushi rice.",
      "Place a nori sheet on a bamboo mat.",
      "Spread rice and add cucumber and avocado.",
      "Roll tightly and slice into pieces."
    ]
  },
  {
    id: 4,
    title: "Pancakes",
    emoji: "🥞",
    minutes: 15,
    difficulty: "Easy",
    cuisine: "American",
    ingredients: ["Flour", "Milk", "Egg", "Sugar", "Baking powder"],
    steps: [
      "Mix the dry ingredients in a bowl.",
      "Add milk and egg, then whisk.",
      "Pour batter onto a heated pan.",
      "Flip when bubbles appear and cook the other side."
    ]
  }
];

export function getRecipe(id: string) {
  return recipes.find((recipe) => recipe.id === Number(id));
}
