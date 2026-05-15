export default function QRCodeDisplay({ size = 200 }) {
  const cells = 21
  const cellSize = size / cells
  
  // Generate a deterministic QR-like pattern
  const pattern = []
  for (let row = 0; row < cells; row++) {
    for (let col = 0; col < cells; col++) {
      const isFinderPattern =
        (row < 7 && col < 7) ||
        (row < 7 && col >= cells - 7) ||
        (row >= cells - 7 && col < 7)
      
      const isFinderBorder =
        isFinderPattern && (
          row === 0 || row === 6 || col === 0 || col === 6 ||
          row === cells - 7 || row === cells - 1 ||
          col === cells - 7 || col === cells - 1
        )
      
      const isFinderInner =
        isFinderPattern && (
          (row >= 2 && row <= 4 && col >= 2 && col <= 4) ||
          (row >= 2 && row <= 4 && col >= cells - 5 && col <= cells - 3) ||
          (row >= cells - 5 && row <= cells - 3 && col >= 2 && col <= 4)
        )

      const isData = !isFinderPattern && ((row * 7 + col * 13) % 3 === 0 || (row + col) % 5 === 0)
      
      if (isFinderBorder || isFinderInner || isData) {
        pattern.push({ row, col })
      }
    }
  }

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <rect width={size} height={size} fill="white" />
      {pattern.map(({ row, col }, i) => (
        <rect
          key={i}
          x={col * cellSize}
          y={row * cellSize}
          width={cellSize}
          height={cellSize}
          fill="#111827"
        />
      ))}
    </svg>
  )
}
