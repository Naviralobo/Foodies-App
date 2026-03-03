import Link from "next/link";
import { twMerge } from "tailwind-merge";

export default function LinkButton({ children, className = "", ...props }) {
  return (
    <Link
      {...props}
      className={twMerge(
        `inline-block bg-(--bg-primary) text-(--text-primary) p-4 rounded-lg hover:bg-gray-800 transition-colors duration-300 ${className}`,
      )}
    >
      {children}
    </Link>
  );
}
