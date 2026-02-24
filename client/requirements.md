## Packages
zustand | Global state management for the shopping cart
framer-motion | Page transitions and fluid scroll animations

## Notes
Tailwind Config - extend fontFamily:
fontFamily: {
  sans: ["var(--font-sans)"],
  serif: ["var(--font-serif)"],
}

The backend API handles prices in cents. The frontend converts this to dollars by dividing by 100.
