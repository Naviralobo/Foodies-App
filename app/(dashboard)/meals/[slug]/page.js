export default async function MealDetailPage({ params }) {
  const { slug } = await params;

  return (
    <div className="p-4">
      <p>
        You are viewing the recipe of: <span className="font-bold">{slug}</span>
      </p>
    </div>
  );
}
