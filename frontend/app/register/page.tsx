"use client";

import { useState } from "react";
import { register } from "@/lib/api";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function RegisterPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const [form, setForm] = useState({
    name: "",
    username: "",
    email: "",
    password: "",
  });

  async function handleSubmit(e: any) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const result = await register(form);
      if (result.success === false) {
        setError(result.message || "Registration failed");
      } else {
        setSuccess(true);
        setTimeout(() => {
          router.push("/login");
        }, 2000);
      }
    } catch (err) {
      console.error("Registration error:", err);
      setError("Could not connect to the server. Please try again later.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-md mx-auto px-6 py-12">
      <div className="glass-card p-8">
        <h2 className="text-3xl font-bold mb-2">Create Account</h2>

        <p className="text-gray-400 mb-8 text-sm">Join us and start shopping today.</p>

        {error && (
          <div className="mb-6 p-4 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
            {error}
          </div>
        )}

        {success && (
          <div className="mb-6 p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm">
            Account created successfully! Redirecting to login...
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-400 uppercase mb-2 tracking-wider">
              Full Name
            </label>
            <input
              type="text"
              placeholder="John Doe"
              className="input-field"
              required
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-400 uppercase mb-2 tracking-wider">
              Username
            </label>
            <input
              type="text"
              placeholder="johndoe"
              className="input-field"
              required
              onChange={(e) => setForm({ ...form, username: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-400 uppercase mb-2 tracking-wider">
              Email Address
            </label>
            <input
              type="email"
              placeholder="name@example.com"
              className="input-field"
              required
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-400 uppercase mb-2 tracking-wider">
              Password
            </label>
            <input
              type="password"
              placeholder="••••••••"
              className="input-field"
              required
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
            <p className="text-[10px] text-gray-500 mt-2 leading-relaxed">
              Min. 10 chars, must include: Uppercase, Lowercase, Number, and Special Character (!@#$%^&*)
            </p>
          </div>

          <button 
            type="submit" 
            disabled={loading || success}
            className="btn-primary w-full mt-6 py-4"
          >
            {loading ? "Creating account..." : "Sign Up"}
          </button>
        </form>

        <p className="mt-8 text-center text-sm text-gray-400">
          Already have an account?{" "}
          <Link href="/login" className="text-indigo-400 hover:underline font-medium">
            Sign in here
          </Link>
        </p>
      </div>
    </div>
  );
}