import Link from "next/link";
import SubHeading from "../components/SubHeading";

export default function Home() {
  return (
    <main className="text-center">
      <p className="text-5xl font-bold mt-30">Welcome to Foodies Community!</p>
      <p className="my-10 text-2xl italic">
        Discover and share your favorite recipes with our vibrant community of
        food lovers.
      </p>
      <div className="flex gap-3 justify-center ">
        <Link
          href="/meals"
          className="mt-6 inline-block bg-(--primary-black) text-(--primary-white) px-6 py-5 rounded-xl w-50 hover:bg-gray-800 transition-colors duration-300"
        >
          Explore Recipes
        </Link>
        <Link
          href="/about"
          className="mt-6 inline-block bg-(--primary-black) text-(--primary-white) px-6 py-5 rounded-xl w-50 hover:bg-gray-800 transition-colors duration-300"
        >
          Learn More
        </Link>
      </div>
    </main>
  );
}
