import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center px-4">
      <img
        src="/images/pokeball.png"
        alt="Pokeball"
        className="w-32 h-32 mb-6 animate-bounce"
      />

      <h1 className="text-4xl font-extrabold text-red-500 mb-2">
        404 - Page Not Found
      </h1>
      <p className="text-white mb-8">
        Oops! The page you’re looking for doesn’t exist.
      </p>

      <Link
        to="/"
        className="px-6 py-3 glass-card text-white font-semibold rounded-lg shadow-lg transition"
      >
        Back to Dashboard
      </Link>
    </div>
  );
}
