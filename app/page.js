import Link from "next/link";
import SubHeading from "./components/SubHeading";

export default function Home() {
  return (
    <main className="text-center">
      <SubHeading>Welcome to Foodies Community!</SubHeading>
      <p className="mt-4 text-2xl italic">
        Discover and share your favorite recipes with our vibrant community of
        food lovers.
      </p>
      <p className="mt-4 text-2xl italic">
        Whether you're a seasoned chef or just starting out, <br />
        Foodies is the perfect place to explore new culinary adventures and
        connect with fellow food enthusiasts.
      </p>
      <Link
        href="/meals"
        className="mt-6 inline-block bg-(--primary-black) text-(--primary-white) px-6 py-3 rounded hover:bg-gray-800 transition-colors duration-300"
      >
        Explore Recipes
      </Link>
    </main>
  );
}
