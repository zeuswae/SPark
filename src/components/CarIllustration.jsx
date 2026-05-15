const colorMap = {
  White: '#FFFFFF',
  Black: '#1a1a1a',
  'Gray/Silver': '#9CA3AF',
  Blue: '#1E74F2',
  Green: '#22C55E',
  Red: '#EF4444',
}

export default function CarIllustration({ color = 'Blue', size = 200 }) {
  const fill = colorMap[color] || colorMap.Blue
  const strokeColor = color === 'White' ? '#CBD5E1' : 'none'

  return (
    <svg width={size} height={size * 0.5} viewBox="0 0 200 100" xmlns="http://www.w3.org/2000/svg">
      {/* Car body */}
      <path
        d="M30 60 L40 35 Q45 25 55 25 L145 25 Q155 25 160 35 L170 60 Q172 65 170 68 L170 75 L30 75 L30 68 Q28 65 30 60Z"
        fill={fill}
        stroke={strokeColor}
        strokeWidth="1"
      />
      {/* Roof */}
      <path
        d="M60 25 L70 12 Q75 8 85 8 L115 8 Q125 8 130 12 L140 25"
        fill={fill}
        stroke={strokeColor}
        strokeWidth="1"
      />
      {/* Windows */}
      <path d="M65 25 L73 14 Q76 11 82 11 L98 11 L98 25 Z" fill="#87CEEB" opacity="0.7" />
      <path d="M102 11 L118 11 Q124 11 127 14 L135 25 L102 25 Z" fill="#87CEEB" opacity="0.7" />
      {/* Wheels */}
      <circle cx="60" cy="75" r="14" fill="#333" />
      <circle cx="60" cy="75" r="8" fill="#666" />
      <circle cx="60" cy="75" r="3" fill="#999" />
      <circle cx="140" cy="75" r="14" fill="#333" />
      <circle cx="140" cy="75" r="8" fill="#666" />
      <circle cx="140" cy="75" r="3" fill="#999" />
      {/* Headlights */}
      <rect x="165" y="50" width="8" height="6" rx="2" fill="#FCD34D" />
      <rect x="27" y="50" width="8" height="6" rx="2" fill="#FCD34D" />
      {/* Door handle */}
      <rect x="95" y="40" width="12" height="3" rx="1.5" fill={fill} opacity="0.6" />
    </svg>
  )
}
