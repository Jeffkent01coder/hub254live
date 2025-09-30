import MovieCard from "../components/MovieCard.jsx";
import {
  movies,
  nowShowing,
  comingSoon,
  streaming as streamingList,
  kenyanFilms,
} from "../data/movies.js";

export default function Movies() {
  return (
    <div className="container-responsive py-6">
      <h1 className="text-xl font-semibold">Movies</h1>
      <div className="mt-4 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-7 2xl:grid-cols-8 gap-4 full-bleed">
        {movies.map((m) => (
          <MovieCard key={m.id} movie={m} />
        ))}
      </div>

      <section className="mt-10 full-bleed">
        <h2 className="text-lg font-semibold mb-3">Now Showing</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-7 2xl:grid-cols-8 gap-4">
          {nowShowing.map((m) => (
            <MovieCard key={m.id} movie={m} />
          ))}
        </div>
      </section>

      <section className="mt-10 full-bleed">
        <h2 className="text-lg font-semibold mb-3">Coming Soon</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-7 2xl:grid-cols-8 gap-4">
          {comingSoon.map((m) => (
            <MovieCard key={m.id} movie={m} />
          ))}
        </div>
      </section>

      <section className="mt-10 full-bleed">
        <h2 className="text-lg font-semibold mb-3">Streaming</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-7 2xl:grid-cols-8 gap-4">
          {streamingList.map((m) => (
            <MovieCard key={m.id} movie={m} />
          ))}
        </div>
      </section>

      <section className="mt-10 full-bleed">
        <h2 className="text-lg font-semibold mb-3">Kenyan Films</h2>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Handled as blog posts in future.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-7 2xl:grid-cols-8 gap-4 mt-3">
          {kenyanFilms.map((m) => (
            <MovieCard key={m.id} movie={m} />
          ))}
        </div>
      </section>
    </div>
  );
}
