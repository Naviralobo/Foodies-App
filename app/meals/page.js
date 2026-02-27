import Link from "next/link";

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
      prepTime: "20 mins",
      cookTime: "15 mins",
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
      prepTime: "25 mins",
      cookTime: "10 mins",
    },
  ];
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-4">
      {meals.map((meal) => (
        <div
          key={meal.id}
          className="bg-white rounded-lg shadow-md border border-gray-200 p-4"
        >
          <div className="flex items-center justify-center mb-4">
            <img
              src={meal.image}
              alt={meal.title}
              className="w-full h-50 object-cover"
            />
          </div>
          <div className="p-4">
            <h3 className="text-xl font-semibold mb-2">{meal.title}</h3>
            <p className="text-gray-600 mb-4">{meal.description}</p>
            <p className="text-sm text-gray-500 mb-1">Chef: {meal.chef}</p>
            <p className="text-sm text-gray-500 mb-1">
              Prep Time: {meal.prepTime}
            </p>
            <p className="text-sm text-gray-500">Cook Time: {meal.cookTime}</p>
            <Link
              href={`/meals/${meal.slug}`}
              className="text-blue-500 hover:underline mt-4 block"
            >
              View Recipe
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
}
