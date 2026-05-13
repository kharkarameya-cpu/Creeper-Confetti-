import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Utility to merge Tailwind CSS classes with clsx.
 * Handles conditional classes and deduplication.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Splits text into individually wrappable word spans for GSAP animation.
 * Returns an array of word strings (preserving spaces between lines).
 */
export function splitTextIntoWords(text: string): string[] {
  return text.split(/\s+/).filter(Boolean);
}

/**
 * Check if we're on a touch device (for disabling custom cursor).
 */
export function isTouchDevice(): boolean {
  if (typeof window === "undefined") return false;
  return "ontouchstart" in window || navigator.maxTouchPoints > 0;
}

/**
 * Lerp utility for smooth interpolation.
 */
export function lerp(start: number, end: number, factor: number): number {
  return start + (end - start) * factor;
}
