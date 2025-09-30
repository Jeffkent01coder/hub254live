import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Auth() {
  const [mode, setMode] = useState("signin");
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-900 dark:via-gray-900 dark:to-gray-950 flex items-center justify-center px-4">
      <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        <div className="order-2 md:order-1">
          <div className="mb-6 flex gap-2">
            <button
              onClick={() => setMode("signin")}
              className={`flex-1 px-4 py-2 rounded-xl text-sm ${
                mode === "signin"
                  ? "bg-gray-900 text-white dark:bg-white dark:text-gray-900"
                  : "bg-gray-100 dark:bg-gray-800"
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => setMode("signup")}
              className={`flex-1 px-4 py-2 rounded-xl text-sm ${
                mode === "signup"
                  ? "bg-gray-900 text-white dark:bg-white dark:text-gray-900"
                  : "bg-gray-100 dark:bg-gray-800"
              }`}
            >
              Sign Up
            </button>
          </div>
          <div className="border border-gray-200 dark:border-gray-700 rounded-2xl p-6 bg-white dark:bg-gray-900 shadow-md">
            {mode === "signin" ? (
              <SigninForm onDone={() => navigate("/")} />
            ) : (
              <SignupForm onDone={() => navigate("/")} />
            )}
          </div>
          <p className="mt-4 text-xs text-gray-500 text-center">
            By continuing you agree to our Terms and Privacy Policy.
          </p>
        </div>
        <div className="order-1 md:order-2">
          <div className="relative rounded-3xl overflow-hidden border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6">
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-purple-500/20 rounded-full blur-3xl" />
            <div className="absolute -bottom-10 -right-10 w-52 h-52 bg-blue-500/20 rounded-full blur-3xl" />
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?q=80&w=1600&auto=format&fit=crop"
                alt="Cinema seats"
                className="rounded-2xl mb-4 w-full h-[320px] object-cover transition-transform duration-500 hover:scale-[1.02]"
                loading="eager"
              />
              <div className="grid grid-cols-2 gap-3">
                <img
                  src="https://images.unsplash.com/photo-1475452779376-caebfb988090?q=80&w=1200&auto=format&fit=crop"
                  alt="Football"
                  className="rounded-2xl w-full h-48 object-cover transition-transform duration-500 hover:scale-[1.03]"
                  loading="eager"
                />
                <img
                  src="https://images.unsplash.com/photo-1523419409543-8f8d340d5311?q=80&w=1200&auto=format&fit=crop"
                  alt="Blogging"
                  className="rounded-2xl w-full h-48 object-cover transition-transform duration-500 hover:scale-[1.03]"
                  loading="eager"
                />
              </div>
              <h2 className="mt-4 text-2xl font-semibold">Join HUB254</h2>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Personalize your movies, football, and blog experience.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Input({ label, type = "text", placeholder }) {
  return (
    <label className="block text-sm mb-4">
      <span className="text-gray-700 dark:text-gray-300">{label}</span>
      <input
        type={type}
        placeholder={placeholder}
        className="mt-1 w-full px-3 py-2 rounded-xl bg-gray-100 dark:bg-gray-800 outline-none focus:ring-2 focus:ring-gray-300 dark:focus:ring-gray-600"
      />
    </label>
  );
}

function SigninForm({ onDone }) {
  return (
    <form className="space-y-3">
      <Input label="Email" type="email" placeholder="you@example.com" />
      <Input label="Password" type="password" placeholder="••••••••" />
      <button
        type="button"
        onClick={onDone}
        className="w-full px-4 py-2 rounded-xl bg-gray-900 text-white dark:bg-white dark:text-gray-900"
      >
        Sign In
      </button>
      <button
        type="button"
        onClick={onDone}
        className="w-full px-4 py-2 rounded-xl bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 inline-flex items-center justify-center gap-2"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 48 48"
          width="18"
          height="18"
        >
          <path
            fill="#FFC107"
            d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"
          />
          <path
            fill="#FF3D00"
            d="M6.306,14.691l6.571,4.819C14.655,16.108,18.961,14,24,14c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"
          />
          <path
            fill="#4CAF50"
            d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.623-3.317-11.283-7.946l-6.49,5.006C9.454,39.556,16.158,44,24,44z"
          />
          <path
            fill="#1976D2"
            d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-3.992,5.571c0.001-0.001,0.001-0.001,0.002-0.001l6.19,5.238C36.996,39.205,44,35,44,24C44,22.659,43.862,21.35,43.611,20.083z"
          />
        </svg>
        Sign in with Google
      </button>
    </form>
  );
}

function SignupForm({ onDone }) {
  return (
    <form className="space-y-3">
      <Input label="Name" placeholder="Your Name" />
      <Input label="Email" type="email" placeholder="you@example.com" />
      <Input label="Password" type="password" placeholder="Create a password" />
      <button
        type="button"
        onClick={onDone}
        className="w-full px-4 py-2 rounded-xl bg-gray-900 text-white dark:bg-white dark:text-gray-900"
      >
        Create Account
      </button>
    </form>
  );
}
