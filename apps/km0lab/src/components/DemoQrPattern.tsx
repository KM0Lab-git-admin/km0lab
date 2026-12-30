interface DemoQrPatternProps {
  payload: string
  label: string
}

const SIZE = 25
const isFinder = (x: number, y: number) => {
  const inBox = (ox: number, oy: number) =>
    x >= ox && x < ox + 7 && y >= oy && y < oy + 7
  return inBox(0, 0) || inBox(SIZE - 7, 0) || inBox(0, SIZE - 7)
}
const finderOn = (x: number, y: number) => {
  const lx = x >= SIZE - 7 ? x - (SIZE - 7) : x
  const ly = y >= SIZE - 7 ? y - (SIZE - 7) : y
  const edge = lx === 0 || lx === 6 || ly === 0 || ly === 6
  const core = lx >= 2 && lx <= 4 && ly >= 2 && ly <= 4
  return edge || core
}

/** Deterministic QR-like placeholder for the payload; replaced by a real encoder later. */
const DemoQrPattern = ({ payload, label }: DemoQrPatternProps) => {
  let seed = 0
  for (const char of payload) seed = (seed * 31 + char.charCodeAt(0)) >>> 0
  const cells: { x: number; y: number }[] = []
  for (let y = 0; y < SIZE; y += 1)
    for (let x = 0; x < SIZE; x += 1) {
      if (isFinder(x, y)) {
        if (finderOn(x, y)) cells.push({ x, y })
        continue
      }
      seed = (seed * 1103515245 + 12345) >>> 0
      if ((seed >>> 16) % 2 === 0) cells.push({ x, y })
    }
  return (
    <svg
      role="img"
      aria-label={label}
      viewBox={`-2 -2 ${SIZE + 4} ${SIZE + 4}`}
      className="h-full w-full rounded-2xl bg-card text-km0-blue-900"
    >
      {cells.map((cell) => (
        <rect
          key={`${cell.x}-${cell.y}`}
          x={cell.x}
          y={cell.y}
          width={1}
          height={1}
          className="fill-current"
        />
      ))}
    </svg>
  )
}

export default DemoQrPattern
