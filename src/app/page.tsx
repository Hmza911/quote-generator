"use client";

import Navbar from "@/components/Navbar";
import { useState, useEffect } from "react";
import { BackgroundBeamsWithCollision } from "@/components/ui/background-beams-with-collision";

import axios from "axios";

interface Quote {
  quote: string;
  author: string;
  category: string;
}

export default function Home() {
  const [data, setData] = useState<Quote>({ quote: "", author: "", category: "" });
  const [loading, setLoading] = useState(false);

  const fetchQuote = async () => {
    setLoading(true);
    try {
      const response = await axios.get("https://api.api-ninjas.com/v1/quotes", {
        headers: { "X-Api-Key": process.env.NEXT_PUBLIC_RANDOM_API_KEY },
      });
      const data = response.data[0];
      setData(data);
    } catch (error) {
      console.error(error);
      setData({ quote: "Error fetching quote", author: "", category: "" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuote();
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-black dark:bg-gray-900 transition-colors duration-500 relative overflow-hidden">

      <Navbar />

      {/* Background Beams */}
      <BackgroundBeamsWithCollision className="absolute inset-0 pointer-events-none">
        <></>
      </BackgroundBeamsWithCollision>

      {/* Centered Quote Box */}
      <main className="flex justify-center items-center flex-1 z-10 relative p-6">
        <div className="bg-white/10 dark:bg-gray-900/20 backdrop-blur-md w-full max-w-xl p-10 rounded-3xl shadow-2xl flex flex-col items-center transition-all duration-500 hover:scale-105">
          <p className="text-white dark:text-gray-100 text-lg text-center leading-relaxed">
           &quot;{data.quote}&quot;
          </p>

          {data.author && (
            <p className="mt-4 text-sm text-white dark:text-gray-200 italic">
              — {data.author}
            </p>
          )}

          {data.category && (
            <span className="mt-2 px-3 py-1 text-xs bg-white/20 dark:bg-gray-700/50 text-white dark:text-gray-200 rounded-full uppercase tracking-widest">
              {data.category}
            </span>
          )}


          <button
            onClick={fetchQuote}
            className="mt-6 bg-gray-700 border border-black hover:bg-gray-800 text-white dark:bg-gray-200 dark:text-black dark:border-gray-700 dark:hover:bg-gray-300 py-2 px-8 rounded-full font-semibold shadow-md transition-all duration-300 active:scale-95"
          >
            {loading ? "Loading..." : "Generate Quote"}
          </button>
        </div>
      </main>

      <footer className="py-4 flex justify-center mt-auto text-sm opacity-70 text-gray-800 dark:text-gray-300 transition-colors duration-500">
        © 2025 Quote Generator
      </footer>
    </div>
  );
}
