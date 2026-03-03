import LinkButton from "../components/LinkButton";

export default function Home() {
  return (
    <main className="text-center">
      <p className="text-5xl font-bold mt-30">Welcome to Foodies Community!</p>
      <p className="my-10 text-2xl italic">
        Discover and share your favorite recipes with our vibrant community of
        food lovers.
      </p>
      <div className="flex gap-3 justify-center ">
        <LinkButton href="/meals">Explore Recipes</LinkButton>
        <LinkButton href="/about">Learn More</LinkButton>        
      </div>
    </main>
  );
}
