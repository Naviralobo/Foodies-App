export default function DashboardLayout({
  children,
  analytics,
  recent,
  popular,
}) {
  return (
    <div className="p-4">
      <p className="text-4xl font-bold my-4 text-center">Foodies Dashboard</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="gap-4 bg-gray-100 p-4 rounded-3xl shadow">
          <h2 className="text-xl font-bold mb-2">Analytics</h2>
          <div className="text-gray-600">{analytics}</div>
        </div>
        <div className="gap-4 bg-green-50 p-4 rounded-3xl shadow">
          <h2 className="text-xl font-bold mb-2">Popular</h2>
          <div className="text-gray-600">{popular}</div>
        </div>
        <div className="gap-4 bg-red-50 p-4 rounded-3xl shadow">
          <h2 className="text-xl font-bold mb-2">Recent</h2>
          <div className="text-gray-600">{recent}</div>
        </div>
        <div className="text-2xl text-gray-600 bg-amber-100  p-10 rounded-3xl shadow flex items-center justify-center text-center">
          {children}
        </div>
      </div>
    </div>
  );
}
