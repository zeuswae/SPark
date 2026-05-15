export default function SparkLogo({ size = 200 }) {
  const scale = size / 200

  return (
    <div className="flex flex-col items-center" style={{ transform: `scale(${scale})`, transformOrigin: 'center' }}>
      {/* Dog on car illustration */}
      <svg width="120" height="80" viewBox="0 0 120 80" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Speed lines */}
        <line x1="5" y1="45" x2="20" y2="45" stroke="#3B82F6" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="8" y1="52" x2="18" y2="52" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" />
        {/* Car body */}
        <path d="M30 55 L35 40 Q38 34 45 34 L85 34 Q90 34 92 40 L97 55 Q98 58 97 60 L97 65 L30 65 L30 60 Q29 58 30 55Z" fill="#3B82F6" stroke="#2563EB" strokeWidth="1" />
        {/* Car roof */}
        <path d="M50 34 L53 24 Q55 20 60 20 L75 20 Q80 20 82 24 L85 34" fill="#3B82F6" stroke="#2563EB" strokeWidth="1" />
        {/* Windows */}
        <path d="M52 34 L55 26 Q56 23 59 23 L67 23 L67 34 Z" fill="#B0D4FF" />
        <path d="M69 23 L77 23 Q80 23 81 26 L83 34 L69 34 Z" fill="#B0D4FF" />
        {/* Wheels */}
        <circle cx="42" cy="65" r="8" fill="#1E293B" />
        <circle cx="42" cy="65" r="4" fill="#64748B" />
        <circle cx="85" cy="65" r="8" fill="#1E293B" />
        <circle cx="85" cy="65" r="4" fill="#64748B" />
        {/* Dog */}
        <ellipse cx="72" cy="16" rx="8" ry="7" fill="white" stroke="#2563EB" strokeWidth="1.5" />
        {/* Dog ears */}
        <path d="M65 12 Q63 6 67 9" stroke="#2563EB" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        <path d="M79 12 Q81 6 77 9" stroke="#2563EB" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        {/* Dog eye */}
        <circle cx="74" cy="15" r="1.5" fill="#2563EB" />
        {/* Dog nose */}
        <ellipse cx="77" cy="18" rx="1.5" ry="1" fill="#2563EB" />
        {/* Lightning bolt */}
        <polygon points="95,5 88,18 93,18 87,30 100,15 95,15 100,5" fill="#F5C518" stroke="#D4A400" strokeWidth="0.5" />
      </svg>
      {/* SPark text */}
      <div className="flex items-baseline mt-1">
        <span className="font-bebas text-4xl text-spark-blue tracking-wide">S</span>
        <span className="font-bebas text-4xl text-spark-gold tracking-wide">P</span>
        <span className="font-bebas text-4xl text-spark-blue tracking-wide">ark</span>
      </div>
    </div>
  )
}
