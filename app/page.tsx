"use client";

import { supabase } from "@/lib/supabase";

export default function Home() {
  const loginWithGoogle = async () => {
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/dashboard`,
      },
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">
      <div className="bg-white/20 backdrop-blur-lg p-10 rounded-3xl shadow-2xl text-center w-[350px] border border-white/30">
        <h1 className="text-2xl font-bold text-white mb-6">
          Welcome Back 👋
        </h1>

        <button
          onClick={loginWithGoogle}
          className="w-full bg-white text-black font-semibold py-3 rounded-xl shadow-md hover:scale-105 hover:shadow-xl transition-all duration-300"
        >
          Sign in with Google
        </button>

        <p className="text-white/80 text-sm mt-6">
          Secure login powered by Supabase
        </p>
      </div>
    </div>
  );
}
