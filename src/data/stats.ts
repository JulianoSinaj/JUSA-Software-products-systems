export interface Stat {
  value: string
  label: string
}

/* Only claims the repository itself backs up. */
export const stats: Stat[] = [
  { value: 'Full lifecycle', label: 'from architecture to deployment' },
  { value: 'Web and mobile', label: 'clients on a shared API' },
  { value: 'UNICAM', label: 'Computer Science degree, 2026' },
]
