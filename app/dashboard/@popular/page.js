export default function PopularSlot() {
  const popularRecipes = [
    { id: 1, title: "Spaghetti Carbonara", author: "Chef Mario", likes: 127 },
    { id: 2, title: "Chicken Tikka Masala", author: "Chef Aisha", likes: 98 },
    { id: 3, title: "Sushi Platter", author: "Chef Kenji", likes: 45 },
  ];

  return (
    <div>
      {popularRecipes.map((meal) => (
        <div key={meal.id} className="mb-4 p-4 border rounded">
          <span className="text-lg font-bold">{meal.title}</span>
          <span className="text-sm text-gray-600"> By {meal.author}</span>
          <span className="text-sm text-gray-500"> - {meal.likes} likes</span>
        </div>
      ))}
    </div>
  );
}
