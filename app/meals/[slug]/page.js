export default async function MealDetailPage({ params }) {
  const { slug } = await params;

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Meal Detail: {slug}</h1>
      <p>This is the detail page for the meal with slug: {slug}</p>
    </div>
  );
}
