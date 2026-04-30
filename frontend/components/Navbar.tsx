"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getToken, logout } from "@/lib/api";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const router = useRouter();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    setIsLoggedIn(!!getToken());
  }, []);

  const handleLogout = () => {
    logout();
    setIsLoggedIn(false);
    router.push("/login");
  };

  return (
    <nav className="glass fixed top-0 left-0 right-0 z-50 m-4 px-6 py-4 flex items-center justify-between">
      <Link href="/" className="text-xl font-bold tracking-tighter hover:opacity-80 transition-opacity">
        SBD<span className="text-gradient">STORE</span>
      </Link>
      
      <div className="flex items-center gap-6">
        <Link href="/products" className="text-sm font-medium hover:text-indigo-400 transition-colors">
          Products
        </Link>
        
        {isLoggedIn ? (
          <button 
            onClick={handleLogout}
            className="text-sm font-medium text-red-400 hover:text-red-300 transition-colors cursor-pointer"
          >
            Logout
          </button>
        ) : (
          <div className="flex items-center gap-4">
            <Link href="/login" className="text-sm font-medium hover:text-indigo-400 transition-colors">
              Login
            </Link>
            <Link href="/register" className="btn-primary py-2 px-4 text-xs">
              Sign Up
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
