import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function formatCategory(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1)
}

export function formatDate(value: string) {
  return new Intl.DateTimeFormat('en-IN', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(value))
}

export function splitParagraphs(value: string | null | undefined) {
  return (value ?? '')
    .split('\n')
    .map((part) => part.trim())
    .filter(Boolean)
}

export function withImageTransform(url: string | null | undefined) {
  if (!url) return ''
  // Only append transform params for Supabase Storage URLs.
  // External URLs (e.g. AI image API) do not support these query params.
  if (!url.includes('supabase.co')) return url
  const joiner = url.includes('?') ? '&' : '?'
  return `${url}${joiner}width=800&quality=80`
}

export function isExternalVideo(url: string) {
  return /youtube\.com|youtu\.be|vimeo\.com/i.test(url)
}

export function isCoarsePointer() {
  return typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches
}
