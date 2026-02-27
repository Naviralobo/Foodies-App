// import Link from "next/link";

export default function MealsLayout({ children }) {
  return (
    <div className="p-4">
      <div className="border-2 p-4 mb-3 rounded-lg bg-gray-50 w-max">
        <p className="text-2xl font-bold">Meals Recipes</p>
        <div className="px-5 text-xl italic">
          <p>
            Discover delicious and diverse recipes from our community around the
            world.
          </p>
          <p>Know the recipe ! Make it yourself ! Enjoy it !</p>

          {/* <Link
          href="/meals"
          className="text-blue-500 hover:border-blue-900 hover:text-blue-900 border-2 border-blue-500 rounded px-4 py-2 mt-4 inline-block"
        >
          View All Meals
        </Link> */}
        </div>
      </div>
      <div>{children}</div>
    </div>
  );
}
