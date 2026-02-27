export default function Loading() {
  const heading = "Loading Meal Details...";

  return (
    <div className="min-h-[40vh] flex flex-col items-center justify-center gap-6 text-center">
      <h1 className="text-4xl font-bold mb-4">
        {heading.split("").map((ch, i) => (
          <span
            key={i}
            className="inline-block animate-bounce motion-reduce:animate-none"
            style={{ animationDelay: `${i * 0.06}s` }}
          >
            {ch === " " ? "\u00A0" : ch}
          </span>
        ))}
      </h1>

      <p className="text-xl italic">
        Please wait while we fetch the meal information.
      </p>
    </div>
  );
}
