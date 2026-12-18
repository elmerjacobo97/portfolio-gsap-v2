import { site } from '@/shared/lib/site'
import { brandMarkRects, brandMarkViewBox } from '@/shared/lib/brand-mark'

export function BrandMark() {
  return (
    <span className="inline-flex items-center">
      <svg
        aria-hidden
        viewBox={brandMarkViewBox}
        className="h-6 w-auto overflow-visible"
        shapeRendering="crispEdges"
      >
        {brandMarkRects.map((rect) => (
          <rect
            key={`${rect.x}-${rect.y}`}
            x={rect.x}
            y={rect.y}
            width={rect.width}
            height={1}
            className="fill-accent transition-colors duration-300 group-hover:fill-text group-focus-visible:fill-text"
          />
        ))}
      </svg>
      <span className="sr-only">{site.name}</span>
    </span>
  )
}
