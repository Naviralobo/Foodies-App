export default function AnalyticsSlot() {
  // apply style
  const countDivStyle = "flex flex-col align-middle items-center";
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 p-6">
      <div className={countDivStyle}>
        <div className="text-6xl mb-2 font-bold text-blue-500">1,234</div>
        <div className="text-sm text-gray-600">Total Views</div>
      </div>
      <div className={countDivStyle}>
        <div className="text-6xl mb-2 font-bold text-green-700">89</div>
        <div className="text-sm text-gray-600">Shared Recipes</div>
      </div>
      <div className={countDivStyle}>
        <div className="text-6xl mb-2 font-bold text-red-700">321</div>
        <div className="text-sm text-gray-600">Community Members</div>
      </div>
    </div>
  );
}
