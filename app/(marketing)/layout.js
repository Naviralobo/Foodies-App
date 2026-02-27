// This page appears only for the pages in marketing group

export default function MarketingLayout({ children }) {
  return (
    <div className="min-h-full bg-gray-100">
      <div className="text-center py-4 bg-gray-200 text-2xl font-semibold">
        Join the community of 10,000+ food enthusiasts!
      </div>
      {children}
    </div>
  );
}
