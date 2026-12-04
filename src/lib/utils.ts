import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

/** shadcn's standard class-name helper (used by future components added to src/components/ui) */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
