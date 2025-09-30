export default function MatchCard({ match }) {
  return (
    <div className="rounded-2xl p-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 flex items-center justify-between">
      <div className="text-sm font-medium">
        {match.home} vs {match.away}
      </div>
      <div className="text-xs text-gray-500">
        {match.status} {match.hs} - {match.as}
      </div>
    </div>
  );
}
