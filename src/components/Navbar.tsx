"use client";

import React from "react";
import Link from "next/link";
import { useTheme } from "@/provider/ThemeProvider";

export default function Navbar() {


  return (
    <nav className="flex justify-between items-center px-8 py-4 shadow-md bg-gradient-to-r from-teal-900 to-teal-800 text-white transition-colors duration-300 z-10 relative">
      <Link href="/" className="text-3xl max-[767px]:text-xl font-bold">Quote Generator</Link>




    </nav>
  );
}
