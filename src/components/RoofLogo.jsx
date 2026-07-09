// קו הגג מכרטיס הביקור של כרמית - הלוגו המזוהה שלה
export default function RoofLogo({ className = 'w-16 h-10', stroke = '#E8813C' }) {
  return (
    <svg
      viewBox="0 0 120 60"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M8 52 L58 14 L86 34"
        stroke={stroke}
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M64 26 L88 10 L114 28"
        stroke={stroke}
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M22 42 L22 30 L32 30 L32 35"
        stroke={stroke}
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
