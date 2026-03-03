import Link from "next/link";
import MealCard from "../components/MealCard";

export default function MealsPage() {
  const meals = [
    {
      id: 1,
      slug: "spaghetti-carbonara",
      title: "Spaghetti Carbonara",
      description:
        "A classic Italian pasta dish made with eggs, cheese, pancetta, and pepper.",
      image:
        "https://tse4.mm.bing.net/th/id/OIP.bgudberPinvX8Iw_XNiiAAHaE8?pid=Api&h=220&P=0",
      chef: "Chef Mario",
      likes:100,
      category: "Italian",
      prepTime: "15 mins",
      cookTime: "20 mins",
    },
    {
      id: 2,
      slug: "chicken-tikka-masala",
      title: "Chicken Tikka Masala",
      description:
        "Tender chicken pieces cooked in a creamy tomato sauce with aromatic spices.",
      image:
        "https://easychickenrecipes.com/wp-content/uploads/2019/03/chicken-tikka-masala-recipe-2-of-6.jpg",
      chef: "Chef Anjali",
      likes: 150,
      category: "Indian",
      prepTime: "30 mins",
      cookTime: "25 mins",
    },
    {
      id: 3,
      slug: "vegan-buddha-bowl",
      title: "Vegan Buddha Bowl",
      description:
        "A healthy and colorful bowl packed with vegetables, grains, and a tahini-based dressing.",
      image:
        "https://tse3.mm.bing.net/th/id/OIP.F_yy3-U1LZmKQurG-DlDHgHaIL?pid=Api&h=220&P=0",
      chef: "Chef Priya",
      likes: 200,
      category: "Vegan",
      prepTime: "25 mins",
      cookTime: "10 mins",
    },
  ];
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 p-4">
      {meals.map((meal) => (
        <MealCard key={meal.id} meal={meal} />
      ))}
    </div>
  );
}
