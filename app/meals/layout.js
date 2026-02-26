import Link from "next/link";
import SubHeading from "../components/SubHeading";

export default function MealsLayout({ children }) {
  return (
    <div>
      <SubHeading>Meals Recipes</SubHeading>
      <div className="text-center">
        <p className="text-xl italic">
          Discover delicious and diverse recipes from our community around the
          world.
        </p>
        <Link
          href="/meals"
          className="text-blue-500 hover:border-blue-900 hover:text-blue-900 border-2 border-blue-500 rounded px-4 py-2 mt-4 inline-block"
        >
          View All Meals
        </Link>
      </div>
      <div>{children}</div>
    </div>
  );
}
