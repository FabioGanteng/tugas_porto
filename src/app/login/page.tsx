'use client';

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { LogIn, Sun, Moon } from "lucide-react";

export default function Login() {
  const [darkMode, setDarkMode] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const form = e.target as HTMLFormElement;
    const email = (form.elements.namedItem("email") as HTMLInputElement).value;
    const password = (form.elements.namedItem("password") as HTMLInputElement).value;

    const res = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json().catch(() => ({}));
    if (res.ok && (data as any).token) {
      localStorage.setItem("token", (data as any).token);
      localStorage.setItem("email", (data as any).email || email);
      router.push("/dashboard");
    } else {
      setError((data as any).message || "Login gagal");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#071026] via-[#08102b] to-[#03040a] text-gray-100 overflow-hidden">
      {/* ambient shapes */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <svg className="absolute -left-72 top-12 opacity-30 blur-3xl" width="700" height="700" viewBox="0 0 600 600" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="lgA" x1="0" x2="1">
              <stop offset="0" stopColor="#06b6d4" />
              <stop offset="1" stopColor="#7c3aed" />
            </linearGradient>
          </defs>
          <circle cx="300" cy="300" r="220" fill="url(#lgA)" />
        </svg>
        <svg className="absolute right-[-160px] bottom-[-140px] opacity-20 blur-2xl" width="600" height="600" viewBox="0 0 600 600" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="lgB" x1="0" x2="1">
              <stop offset="0" stopColor="#7c3aed" />
              <stop offset="1" stopColor="#06b6d4" />
            </linearGradient>
          </defs>
          <rect x="50" y="50" width="500" height="500" rx="120" fill="url(#lgB)" />
        </svg>
      </div>

      {/* Back & theme controls */}
      <a
        href="/"
        className="fixed bottom-6 left-6 z-50 px-4 py-2 rounded-lg bg-gradient-to-r from-[#06b6d4] to-[#7c3aed] text-black font-semibold shadow-lg hover:scale-105 transition"
      >
        ← Back
      </a>

      <div className="fixed top-6 right-6 z-50 flex items-center gap-3">
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="p-2 rounded-md bg-white/6 border border-white/8 hover:scale-105 transition"
          title="Toggle Theme"
        >
          {darkMode ? <Sun className="w-5 h-5 text-yellow-300" /> : <Moon className="w-5 h-5 text-sky-300" />}
        </button>
      </div>

      {/* Login Card */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md relative z-10 rounded-3xl p-8 bg-gradient-to-br from-white/4 to-white/6 border border-white/8 backdrop-blur-xl shadow-2xl"
      >
        <div className="flex flex-col items-center mb-6">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r from-[#06b6d4] to-[#7c3aed] mb-4 shadow-lg">
            <LogIn className="w-7 h-7 text-black" />
          </div>
          <h2 className="text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 to-indigo-400 mb-1">
            Sign In
          </h2>
          {/* <p className="text-sm text-slate-300 text-center max-w-xs">
            Access your futuristic dashboard — enter credentials to continue.
          </p> */}
        </div>

        <form className="flex flex-col gap-4" onSubmit={handleLogin}>
          <div>
            <label className="block mb-1 text-sm font-medium text-slate-200" htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              className="w-full px-4 py-3 rounded-xl border border-white/8 bg-transparent text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition"
              placeholder="nis"
              required
            />
          </div>

          <div>
            <label className="block mb-1 text-sm font-medium text-slate-200" htmlFor="password">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              className="w-full px-4 py-3 rounded-xl border border-white/8 bg-transparent text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
              placeholder="password mu"
              required
            />
          </div>

          {error && <div className="text-red-400 text-sm text-center">{error}</div>}

          <button
            type="submit"
            className="mt-2 w-full py-3 rounded-xl bg-gradient-to-r from-[#06b6d4] to-[#7c3aed] text-black font-semibold shadow-lg hover:scale-105 transition flex items-center justify-center gap-3"
          >
            <LogIn className="w-4 h-4" />
            Login
          </button>
        </form>

        {/* <div className="mt-6 text-center text-sm text-slate-400">
          <span>Don't have an account?</span>
          <a href="/register" className="ml-2 text-cyan-300 font-medium hover:underline">Register</a>
        </div> */}

        {/* subtle neon bottom accent */}
        <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 w-72 h-2 rounded-full bg-gradient-to-r from-[#06b6d4] to-[#7c3aed] opacity-50 "></div>
      </motion.div>
    </div>
  );
}