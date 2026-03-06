import { getAllMeals } from "@/lib/meals";
import MealCard from "../components/MealCard";
import { seedDatabase } from "@/lib/seed-data";

export default async function MealsPage() {
  await seedDatabase();
  const meals = await getAllMeals();
  console.log("Meals fetched for page rendering:", meals);
  return (
    <div>
      <div className="mt-8">
        <p className="text-3xl font-bold mb-4">
          Delicious Meals {meals.length > 0 && `(${meals.length})`}
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 p-4">
        {meals?.length > 0 ? (
          meals.map((meal) => <MealCard key={meal.id} meal={meal} />)
        ) : (
          <div>
            <p className="text-2xl font-bold">No meals found.</p>
            <p>Be the first to add a meal!</p>
          </div>
        )}
      </div>
    </div>
  );
}
