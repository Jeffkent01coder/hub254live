export default function Footer() {
  return (
    <footer className="mt-12 border-t border-gray-200 dark:border-gray-800">
      <div className="container-responsive py-8 grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm">
        <div>
          <h3 className="font-semibold mb-2">About</h3>
          <p className="text-gray-600 dark:text-gray-400">
            HUB254 combines Movies, Football, and Blog content for Kenyan
            audiences.
          </p>
        </div>
        <div>
          <h3 className="font-semibold mb-2">Contact</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Email: hello@hub254.ke
          </p>
        </div>
        <div>
          <h3 className="font-semibold mb-2">Social</h3>
          <div className="flex gap-3 text-gray-600 dark:text-gray-400">
            <a
              href="#"
              className="hover:text-gray-900 dark:hover:text-gray-100"
            >
              Twitter
            </a>
            <a
              href="#"
              className="hover:text-gray-900 dark:hover:text-gray-100"
            >
              YouTube
            </a>
            <a
              href="#"
              className="hover:text-gray-900 dark:hover:text-gray-100"
            >
              Instagram
            </a>
          </div>
        </div>
      </div>
      <div className="text-center text-xs text-gray-500 py-4">
        © {new Date().getFullYear()} HUB254
      </div>
    </footer>
  );
}
