import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Приводит email к единому виду: без пробелов по краям и в нижнем регистре. */
export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}
