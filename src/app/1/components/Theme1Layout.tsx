"use client";

import { ReactNode } from "react";
// Import your isolated styles here if you create any
// import "../styles/globals.css";

export default function Theme1Layout({ children }: { children: ReactNode }) {
  return (
    <div className="theme-1-root min-h-screen w-full">
      {/* Add your Theme 1 specific layout components (e.g., Navbar, Footer) here */}
      {children}
    </div>
  );
}
