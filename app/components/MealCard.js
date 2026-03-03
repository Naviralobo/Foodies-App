import Image from "next/image";
import Link from "next/link";

export default function MealCard({ meal }) {
  const { title, likes, description, image, category } = meal;
  return (
    <Link
      href={`/meals/${meal.slug}`}
      className="border rounded-lg overflow-hidden shadow-md 
                hover:shadow-lg transition-all duration-300 
                hover:-translate-y-1 flex flex-col h-full cursor-pointer"
    >
      <Image
        src={image}
        alt={title}
        width={100}
        height={192}
        className="w-full h-48 object-cover hover:scale-105 transition-transform duration-300"
      />

      <div className="p-4 flex flex-col flex-1">
        <h3 className="text-xl font-semibold mb-2">{title}</h3>

        {/* This now fills extra space */}
        <p className="text-gray-600 mb-4 flex-1">{description}</p>

        <hr />
        <div className="flex justify-between">
          <p className="text-sm text-gray-500">Category: {category}</p>
          <p className="text-sm text-gray-500">Likes: {likes}</p>
        </div>
      </div>
    </Link>
  );
}
