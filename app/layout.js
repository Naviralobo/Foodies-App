import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: "Foodies-Share & Discover Amazing Recipes",
  description:
    "Join our community of food lovers to share and discover delicious recipes from around the world. Explore a wide variety of dishes, connect with fellow food enthusiasts, and find your next favorite meal!",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header className="bg-(--bg-primary) text-(--text-primary) shadow-md px-4 ">
          <div className="flex justify-between  items-center">
            <Link href="/" className="mx-5 text-2xl cursor-pointer font-bold hover:text-gray-50 transition-all hover:scale-105 duration-300">
              Foodies
            </Link>
            <nav
              style={{
                padding: "1rem",
              }}
            >
              <Link
                href="/"
                className="inline-block text-(--text-primary) mr-4 hover:text-gray-50 transition-all hover:scale-105 duration-300"
              >
                Home
              </Link>
              <Link
                href="/meals"
                className="inline-block text-(--text-primary) mr-4 hover:text-gray-50 transition-all hover:scale-105 duration-300"
              >
                Meals
              </Link>
              <Link
                href="/dashboard"
                className="inline-block text-(--text-primary) mr-4 hover:text-gray-50 transition-all hover:scale-105 duration-300"
              >
                Dashboard
              </Link>
            </nav>
          </div>
        </header>
        <main className="h-[calc(100vh-120px)] overflow-y-auto ">
          {children}
        </main>
        <footer className="bg-(--bg-primary) text-(--text-primary) h-15 shadow-md flex items-center justify-center">
          &copy; 2026 Foodies Community. All rights reserved.
        </footer>
      </body>
    </html>
  );
}
