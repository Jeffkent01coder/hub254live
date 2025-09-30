import { useState } from "react";
import Modal from "./Modal.jsx";
import { NavLink } from "react-router-dom";
import { FiPlay } from "react-icons/fi";

export default function MovieCard({ movie }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="group rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:shadow-md hover:scale-[1.02]">
      <div
        className="aspect-[3/4] bg-gray-200 dark:bg-gray-700"
        style={{
          backgroundImage: `url(${movie.poster})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="p-3 space-y-1">
        <div className="flex items-center justify-between">
          <h4 className="text-sm font-semibold">{movie.title}</h4>
          <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 dark:bg-gray-700">
            {movie.rating}
          </span>
        </div>
        <div className="text-xs text-gray-500">
          {movie.releaseDate} · {movie.genre.join(", ")}
        </div>
        <div className="flex items-center justify-between pt-2">
          <button
            className="text-sm inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-gray-900 text-white dark:bg-white dark:text-gray-900"
            onClick={() => setOpen(true)}
          >
            <FiPlay /> Trailer
          </button>
          <a className="text-xs underline text-blue-600" href="#">
            Streaming on {movie.streaming}
          </a>
        </div>
        <NavLink
          to={`/movies/${movie.id}`}
          className="block text-xs mt-2 text-gray-600 dark:text-gray-300 underline"
        >
          View details
        </NavLink>
      </div>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title={`${movie.title} — Trailer`}
      >
        <div className="aspect-video w-full overflow-hidden rounded-2xl bg-black">
          <iframe
            className="w-full h-full"
            src={`${movie.trailer}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
            title="YouTube trailer"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      </Modal>
    </div>
  );
}
