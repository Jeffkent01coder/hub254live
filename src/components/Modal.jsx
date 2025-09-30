export default function Modal({ open, onClose, children, title }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black/70 transition-opacity duration-200 opacity-100"
        onClick={onClose}
      />
      <div className="relative bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-2xl w-[98vw] max-w-7xl p-3 md:p-6 shadow-2xl transform transition-all duration-200">
        <div className="flex items-center justify-between mb-3">
          <h4 className="text-lg font-semibold">{title}</h4>
          <button
            className="text-sm px-3 py-1 rounded-xl bg-gray-100 dark:bg-gray-800"
            onClick={onClose}
          >
            Close
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
