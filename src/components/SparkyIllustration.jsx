export default function SparkyIllustration({ size = 200, mood = 'happy' }) {
  const eyeShape = mood === 'sad' ? 'M8,4 Q10,6 12,4' : 'M8,2 Q10,0 12,2'

  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Body */}
      <ellipse cx="50" cy="62" rx="28" ry="25" stroke="white" strokeWidth="2.5" fill="none" />
      {/* Head */}
      <circle cx="50" cy="32" r="18" stroke="white" strokeWidth="2.5" fill="none" />
      {/* Ears */}
      <path d="M35 20 Q30 8 38 14" stroke="white" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M65 20 Q70 8 62 14" stroke="white" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      {/* Eyes */}
      <circle cx="43" cy="30" r="3" fill="white" />
      <circle cx="57" cy="30" r="3" fill="white" />
      {/* Nose */}
      <ellipse cx="50" cy="36" rx="3" ry="2" fill="white" />
      {/* Mouth */}
      {mood === 'sad' ? (
        <path d="M44 42 Q50 39 56 42" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      ) : (
        <path d="M44 40 Q50 45 56 40" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      )}
      {/* Tail with lightning bolt */}
      <path d="M75 55 L82 45 L78 48 L85 38" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      {/* Lightning bolt on body */}
      <path d="M47 55 L52 48 L49 51 L54 44" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      {/* Legs */}
      <line x1="38" y1="82" x2="38" y2="92" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="48" y1="84" x2="48" y2="94" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="54" y1="84" x2="54" y2="94" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="64" y1="82" x2="64" y2="92" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
      {/* Question mark for sad mood */}
      {mood === 'sad' && (
        <text x="78" y="28" fill="white" fontSize="16" fontFamily="Poppins" fontWeight="bold">?</text>
      )}
    </svg>
  )
}
