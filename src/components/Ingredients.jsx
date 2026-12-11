// Hand-drawn ingredient shapes that float around the hero plate.
export function Ingredient({ kind }) {
  switch (kind) {
    case 'lime':
      return (
        <svg viewBox="0 0 100 100">
          <path d="M5 55 A45 45 0 0 0 95 55 Z" fill="#7DBA2F" />
          <path d="M13 55 A37 37 0 0 0 87 55 Z" fill="#D4F07A" />
          <path d="M50 55 L22 80 M50 55 L50 91 M50 55 L78 80" stroke="#F4FFD0" strokeWidth="3" />
        </svg>
      )
    case 'jalapeno':
      return (
        <svg viewBox="0 0 100 100">
          <path d="M20 78 C30 40 60 22 82 26 C86 34 70 58 40 80 C32 86 22 86 20 78 Z" fill="#2E8B2E" />
          <path d="M32 72 C42 50 60 36 76 32" stroke="#7FD06A" strokeWidth="4" strokeLinecap="round" fill="none" />
          <path d="M82 26 C86 18 92 14 96 12" stroke="#6B4B1E" strokeWidth="6" strokeLinecap="round" />
        </svg>
      )
    case 'chile':
      return (
        <svg viewBox="0 0 100 100">
          <path d="M18 74 C26 42 58 24 80 30 C84 38 68 60 38 78 C30 84 20 84 18 74 Z" fill="#E0322B" />
          <path d="M30 68 C40 48 58 38 72 36" stroke="#FF8A70" strokeWidth="4" strokeLinecap="round" fill="none" />
          <path d="M80 30 C84 22 90 18 94 16" stroke="#3E6B1E" strokeWidth="6" strokeLinecap="round" />
        </svg>
      )
    case 'leaf':
      return (
        <svg viewBox="0 0 100 100">
          <path d="M50 92 C20 70 14 40 30 22 C40 32 44 30 50 12 C56 30 60 32 70 22 C86 40 80 70 50 92 Z" fill="#3FA34D" />
          <path d="M50 92 L50 30" stroke="#A7E59A" strokeWidth="3" />
        </svg>
      )
    case 'onion':
      return (
        <svg viewBox="0 0 100 100">
          <ellipse cx="50" cy="50" rx="40" ry="34" fill="none" stroke="#F4EEF6" strokeWidth="9" />
          <ellipse cx="50" cy="50" rx="24" ry="19" fill="none" stroke="#E6D9EE" strokeWidth="6" />
        </svg>
      )
    case 'pineapple':
      return (
        <svg viewBox="0 0 100 100">
          <path d="M18 30 L82 22 L70 84 L26 78 Z" fill="#FFC83D" />
          <path d="M18 30 L82 22 L76 34 L24 40 Z" fill="#FFE38A" />
          <path d="M30 52 L66 48 M28 66 L64 62" stroke="#E8A21C" strokeWidth="3" />
        </svg>
      )
    default:
      return null
  }
}
