"use client";

export default function Error({ error, reset }) {
  return (
    <div className="text-center">
      <h1 className="text-4xl font-bold mb-4">Oops! Something went wrong.</h1>
      <p className="text-xl italic">
        We couldn't load the meal details. Please try again later.
      </p>
      <p className="text-red-500">Error: {error.message}</p>
      <button
        onClick={reset}
        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mt-4"
      >
        Try Again
      </button>
    </div>
  );
}
