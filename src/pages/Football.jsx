import { useState } from "react";
import {
  liveMatches,
  fixtures,
  standings,
  fantasyTips,
} from "../data/football.js";

export default function Football() {
  const tabs = ["Live Scores", "Fixtures", "Standings", "Fantasy Tips"];
  const [tab, setTab] = useState(tabs[0]);
  return (
    <div className="container-responsive py-6">
      <h1 className="text-xl font-semibold">Football</h1>
      <div className="flex gap-2 mt-4 overflow-x-auto">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2 rounded-xl text-sm whitespace-nowrap ${
              tab === t
                ? "bg-gray-900 text-white dark:bg-white dark:text-gray-900"
                : "bg-gray-100 dark:bg-gray-800"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === "Live Scores" && (
        <div className="mt-4 space-y-3">
          {liveMatches.map((m) => (
            <div
              key={m.id}
              className="rounded-2xl p-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 flex items-center justify-between"
            >
              <div className="text-sm font-medium">
                {m.home} vs {m.away}
              </div>
              <div className="text-xs text-gray-500">
                {m.status} {m.hs}-{m.as} {m.time}
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === "Fixtures" && (
        <div className="mt-4 space-y-3">
          {fixtures.map((f) => (
            <div
              key={f.id}
              className="rounded-2xl p-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 flex items-center justify-between"
            >
              <div className="text-sm font-medium">
                {f.home} vs {f.away}
              </div>
              <div className="text-xs text-gray-500">{f.date}</div>
            </div>
          ))}
        </div>
      )}

      {tab === "Standings" && (
        <div className="mt-4 overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="text-left text-gray-600 dark:text-gray-400">
                <th className="py-2 pr-4">Pos</th>
                <th className="py-2 pr-4">Team</th>
                <th className="py-2 pr-4">P</th>
                <th className="py-2 pr-4">W</th>
                <th className="py-2 pr-4">D</th>
                <th className="py-2 pr-4">L</th>
                <th className="py-2 pr-4">Pts</th>
              </tr>
            </thead>
            <tbody>
              {standings.map((s) => (
                <tr
                  key={s.pos}
                  className="border-t border-gray-200 dark:border-gray-800"
                >
                  <td className="py-2 pr-4">{s.pos}</td>
                  <td className="py-2 pr-4">{s.team}</td>
                  <td className="py-2 pr-4">{s.p}</td>
                  <td className="py-2 pr-4">{s.w}</td>
                  <td className="py-2 pr-4">{s.d}</td>
                  <td className="py-2 pr-4">{s.l}</td>
                  <td className="py-2 pr-4 font-semibold">{s.pts}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === "Fantasy Tips" && (
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {fantasyTips.map((p) => (
            <div
              key={p.id}
              className="rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-700"
            >
              <div
                className="h-32 bg-gray-200 dark:bg-gray-700"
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
      )}
    </div>
  );
}
