import { toRuns, type Palette, type SpriteMap } from "@/lib/sprites";

type Props = {
  map: SpriteMap;
  palette: Palette;
  className?: string;
  title?: string;
  style?: React.CSSProperties;
};

/** Renders a pixel sprite as a crisp, scalable SVG. Size it with CSS width. */
export default function Pixel({ map, palette, className, title, style }: Props) {
  const w = map[0].length;
  const h = map.length;
  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      className={className}
      style={style}
      shapeRendering="crispEdges"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      {toRuns(map).map((r, i) => (
        <rect key={i} x={r.x} y={r.y} width={r.w} height={1} fill={palette[r.c]} />
      ))}
    </svg>
  );
}
