import { brandMarkRects, brandMarkViewBox } from '@/shared/lib/brand-mark'

/** Satori-safe copy of the nav mark: plain bone fill, no classes or CSS. */
export function OgLogo() {
  return (
    <svg width={75} height={45} viewBox={brandMarkViewBox}>
      {brandMarkRects.map((rect) => (
        <rect key={`${rect.x}-${rect.y}`} x={rect.x} y={rect.y} width={rect.width} height={1} fill="#E8DCC0" />
      ))}
    </svg>
  )
}
