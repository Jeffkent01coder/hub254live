import { NavLink } from "react-router-dom";
import { useMemo } from "react";
import MovieCard from "../components/MovieCard.jsx";
import { movies } from "../data/movies.js";
import { liveMatches } from "../data/football.js";
import { posts } from "../data/blog.js";

export default function Home() {
  const featuredMovie = useMemo(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const paramId = params.get("featured");
      if (paramId) {
        const byParam = movies.find((m) => m.id === paramId);
        if (byParam) return byParam;
      }
      const manualId =
        typeof localStorage !== "undefined"
          ? localStorage.getItem("featuredId")
          : null;
      if (manualId) {
        const byManual = movies.find((m) => m.id === manualId);
        if (byManual) return byManual;
      }
      const day = new Date().toISOString().slice(0, 10);
      let hash = 0;
      for (let i = 0; i < day.length; i++) {
        hash = (hash * 31 + day.charCodeAt(i)) >>> 0;
      }
      const idx = movies.length ? hash % movies.length : 0;
      return movies[idx] || movies[0];
    } catch {
      return movies[0];
    }
  }, []);
  return (
    <div className="container-responsive">
      {/* Featured autoplay trailer hero (Netflix-style) */}
      <section className="mt-4 mb-6 full-bleed relative rounded-2xl overflow-hidden">
        {(() => {
          const featured = featuredMovie;
          const id =
            featured.trailer?.split("/embed/")?.[1]?.split("?")?.[0] || "";
          const src = `https://www.youtube.com/embed/${id}?autoplay=1&mute=1&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1&loop=1&playlist=${id}`;
          return (
            <div className="relative h-[50vh] md:h-[70vh]">
              <div className="absolute inset-0 bg-black">
                <iframe
                  className="w-full h-full"
                  src={src}
                  title={featured.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
              {/* gradient overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-black/10" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent" />
              {/* content */}
              <div className="absolute left-4 sm:left-10 bottom-6 sm:bottom-10 max-w-xl text-white">
                <h1 className="text-3xl sm:text-5xl font-extrabold drop-shadow">
                  {featured.title}
                </h1>
                <p className="mt-2 text-sm sm:text-base text-gray-200 line-clamp-3 drop-shadow">
                  {featured.overview}
                </p>
                <div className="mt-4 flex gap-2">
                  <button className="px-4 py-2 rounded-xl bg-white text-gray-900 font-medium inline-flex items-center gap-2">
                    ▶ Play
                  </button>
                  <NavLink
                    to="/movies"
                    className="px-4 py-2 rounded-xl bg-gray-900/80 text-white font-medium"
                  >
                    More Info
                  </NavLink>
                  <button
                    onClick={() => {
                      if (typeof localStorage !== "undefined") {
                        const random =
                          movies[Math.floor(Math.random() * movies.length)];
                        localStorage.setItem("featuredId", random.id);
                        window.location.reload();
                      }
                    }}
                    className="px-3 py-2 rounded-xl bg-white/20 text-white border border-white/30"
                  >
                    Shuffle
                  </button>
                </div>
              </div>
            </div>
          );
        })()}
      </section>

      <section className="mt-8 grid gap-6 full-bleed">
        <div className="grid md:grid-cols-2 gap-6 items-start">
          <div>
            <h2 className="text-xl font-semibold mb-3">Featured Movies</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {movies.slice(0, 3).map((m) => (
                <MovieCard key={m.id} movie={m} />
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-xl font-semibold mb-3">Blog Highlights</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {posts.slice(0, 4).map((p) => (
                <div
                  key={p.id}
                  className="rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-700"
                >
                  <div
                    className="h-36 bg-gray-200 dark:bg-gray-700"
                    style={{
                      backgroundImage: `url(${p.image})`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                    }}
                  />
                  <div className="p-3">
                    <div className="text-sm font-medium">{p.title}</div>
                    <div className="text-xs text-gray-500">{p.excerpt}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-3">Live Football</h2>
          <div className="space-y-3">
            {liveMatches.map((m) => (
              <div
                key={m.id}
                className="rounded-2xl p-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 flex items-center justify-between"
              >
                <div className="text-sm">
                  {m.home} vs {m.away}
                </div>
                <div className="text-xs text-gray-500">
                  {m.status} {m.hs}-{m.as} {m.time}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-10 text-center">
        <h3 className="text-xl font-semibold">Join HUB254 community</h3>
        <NavLink
          to="/auth"
          className="inline-block mt-3 px-5 py-2 rounded-xl bg-gray-900 text-white dark:bg-white dark:text-gray-900 hover:scale-105"
        >
          Get Started
        </NavLink>
      </section>
    </div>
  );
}
