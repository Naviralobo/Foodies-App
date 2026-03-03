import Link from "next/link";
import LinkButton from "../components/LinkButton";

export default function MealsLayout({ children }) {
  return (
    <div className="p-4">
      <div className="border border-gray-200 p-4 mb-5 rounded-lg bg-gray-100 w-full">
        <p className="text-2xl font-bold">Meals Recipes</p>
        <div className="italic text-gray-500 relative">
          <p>
            Discover delicious and diverse recipes from our community around the
            world.
          </p>
          <div className="flex gap-2 justify-center mt-2 text-(--text-primary) text-sm text-center absolute left-27 transform -translate-x-1/2">
            <LinkButton href="/meals" className="p-2">
              View Meals
            </LinkButton>
            <LinkButton href="/about" className="p-2">
              Share your Recipe
            </LinkButton>
          </div>
        </div>
      </div>
      <div>{children}</div>
    </div>
  );
}
