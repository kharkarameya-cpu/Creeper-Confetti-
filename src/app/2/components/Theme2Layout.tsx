"use client";

import { ReactNode } from "react";
// Import your isolated styles here if you create any
// import "../styles/globals.css";

export default function Theme2Layout({ children }: { children: ReactNode }) {
  return (
    <div className="theme-2-root min-h-screen w-full">
      {/* Add your Theme 2 specific layout components (e.g., Navbar, Footer) here */}
      {children}
    </div>
  );
}
