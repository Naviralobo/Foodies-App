export default function RecentSlot() {
  const recentActivities = [
    "Alice shared a new recipe: Spaghetti Carbonara",
    "Bob liked your recipe: Chicken Tikka Masala",
    "Charlie commented on your recipe: Sushi Platter",
  ];

  return (
    <div>
      {recentActivities.map((activity, index) => (
        <div key={index} className="mb-2 p-2 border rounded">
          {activity}
        </div>
      ))}
    </div>
  );
}
