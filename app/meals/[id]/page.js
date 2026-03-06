import { getMealById } from "@/lib/meals";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

export default async function MealDetailPage({ params }) {
  const { id } = await params;
  const meal = await getMealById(id);

  if (!meal) {
    notFound();
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      {/* Back Link */}
      <nav className="mb-6">
        <Link
          href="/meals"
          className="text-gray-500 hover:text-gray-800 text-sm"
        >
          ← Back to Meals
        </Link>
      </nav>

      {/* Hero Section */}
      <div className="relative rounded-xl overflow-hidden shadow-lg">
        <Image
          src={meal.image}
          alt={meal.title}
          width={1200}
          height={500}
          className="w-full h-[350px] object-cover"
        />

        <div className="absolute inset-0 bg-black/40 flex flex-col justify-end p-6">
          <h1 className="text-3xl md:text-4xl font-bold text-white">
            {meal.title}
          </h1>
          <p className="text-gray-200 mt-1">By {meal.author}</p>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8 mt-8">
        <div className="md:col-span-2 space-y-8">
          <div>
            <h2 className="text-xl font-semibold mb-2">Description</h2>
            <p className="text-gray-600 leading-relaxed">{meal.description}</p>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-2">Instructions</h2>
            {/* <p className="text-gray-600 whitespace-pre-line leading-relaxed">
              {meal.instructions}
            </p> */}
            <ol>
              {meal.instructions
                .split(/\d+\.\s/)
                .filter(Boolean)
                .map((step, index) => (
                  <li
                    className="text-gray-600"
                    key={index}
                  >{`${index + 1}. ${step.trim()}`}</li>
                ))}
            </ol>
          </div>
        </div>

        <div className="space-y-6">
          {/* Quick Info */}
          <div className="border border-gray-300 rounded-xl p-5 shadow-sm">
            <h3 className="text-sm text-gray-500  font-semibold mb-4 border-bottom">
              Quick Info
            </h3>

            <div className="space-y-2 text-sm">
              <div className="flex justify-between bg-gray-100 p-1 my-2">
                <span>Prep Time</span>
                <strong>{meal.prep_time} mins</strong>
              </div>

              <div className="flex justify-between  bg-gray-100 p-1 my-2">
                <span>Cook Time</span>
                <strong>{meal.cook_time} mins</strong>
              </div>

              <div className="flex justify-between  bg-gray-100 p-1 my-2">
                <span>Servings</span>
                <strong>{meal.servings}</strong>
              </div>

              <div className="flex justify-between  bg-gray-100 p-1 my-2">
                <span>Likes</span>
                <strong>{meal.likes}</strong>
              </div>
            </div>
          </div>

          {/* Chef Info */}
          <div className="border border-gray-300 rounded-xl p-5 shadow-sm">
            <h3 className="text-sm text-gray-500  font-semibold mb-3">
              Chef Info
            </h3>

            <div className="text-sm text-gray-600">
              <p className="font-medium">{meal.author}</p>
              <p>{meal.author_email}</p>
            </div>
          </div>

          {/* Category */}
          <div className=" bg-gray-200 text-gray-700 px-3 py-1 rounded-md text-sm text-center">
            {meal.category}
          </div>
        </div>
      </div>
    </div>
  );
}
