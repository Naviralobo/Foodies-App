import Link from "next/link";
import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header className="bg-(--primary-black) text-(--primary-white) shadow-md px-4 ">
          <div className="flex justify-between items-center">
            <Link href="/dashboard" className="text-2xl cursor-pointer">
              Foodies
            </Link>
            <nav
              style={{
                padding: "1rem",
              }}
            >
              <Link href="/" style={{ color: "white", marginRight: "1rem" }}>
                Home
              </Link>
              <Link
                href="/about"
                style={{ color: "white", marginRight: "1rem" }}
              >
                About
              </Link>
              <Link href="/contact" style={{ color: "white" }}>
                Contact Us
              </Link>
            </nav>
          </div>
        </header>
        <main className="h-[calc(100vh-120px)] overflow-y-auto ">
          {children}
        </main>
        <footer className="bg-(--primary-black) text-(--primary-white) h-15 shadow-md flex items-center justify-center">
          &copy; 2026 Foodies Community. All rights reserved.
        </footer>
      </body>
    </html>
  );
}
