export type Recipe = {
  id: number;
  title: string;
  emoji: string;
  minutes: number;
  difficulty: string;
  cuisine: string;
};

export const recipes: Recipe[] = [
  {
    id: 1,
    title: "Margherita Pizza",
    emoji: "🍕",
    minutes: 25,
    difficulty: "Easy",
    cuisine: "Italian",
  },
  {
    id: 2,
    title: "Chicken Biryani",
    emoji: "🍛",
    minutes: 45,
    difficulty: "Medium",
    cuisine: "Indian",
  },
  {
    id: 3,
    title: "Sushi",
    emoji: "🍣",
    minutes: 35,
    difficulty: "Hard",
    cuisine: "Japanese",
  },
  {
    id: 4,
    title: "Pancakes",
    emoji: "🥞",
    minutes: 15,
    difficulty: "Easy",
    cuisine: "American",
  },
];