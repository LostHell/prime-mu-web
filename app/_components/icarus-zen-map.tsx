import { ICARUS_TERRAIN_PATH } from "@/lib/game/constants/icarus-terrain";
import { ICARUS_ZEN_AREAS } from "@/lib/game/constants/zen";

/** The map's frame in tiles: X 0 to 110 (the ground ends at 97), Y 0 to 256. */
const FRAME_WIDTH = 110;
const FRAME_HEIGHT = 256;
const X_TICKS = [0, 25, 50, 75, 100];
const Y_TICKS = [0, 50, 100, 150, 200, 250];
const LABEL_GAP = 5;

/** A tile's Y on the picture: north (Y 255) at the top, as in the game. */
const top = (y: number) => FRAME_HEIGHT - 1 - y;

/** Icarus with its zen spots numbered as ICARUS_ZEN_AREAS, X growing to the right and Y up. */
export const IcarusZenMap = () => (
  <svg
    viewBox="-22 -4 136 274"
    role="img"
    aria-label={`Map of Icarus with the zen spots 1 to ${ICARUS_ZEN_AREAS.length}`}
    className="mx-auto block w-full max-w-[260px]"
  >
    <rect
      x={0}
      y={0}
      width={FRAME_WIDTH}
      height={FRAME_HEIGHT}
      className="fill-card stroke-border"
      strokeWidth={0.5}
    />
    {X_TICKS.map((x) => (
      <g key={`x${x}`}>
        <line
          x1={x}
          y1={0}
          x2={x}
          y2={FRAME_HEIGHT}
          className="stroke-border"
          strokeWidth={0.3}
        />
        <text
          x={x}
          y={FRAME_HEIGHT + 7}
          textAnchor="middle"
          fontSize={6}
          className="fill-muted-foreground"
        >
          {x}
        </text>
      </g>
    ))}
    {Y_TICKS.map((y) => (
      <g key={`y${y}`}>
        <line
          x1={0}
          y1={FRAME_HEIGHT - y}
          x2={FRAME_WIDTH}
          y2={FRAME_HEIGHT - y}
          className="stroke-border"
          strokeWidth={0.3}
        />
        <text
          x={-3}
          y={FRAME_HEIGHT - y + 2}
          textAnchor="end"
          fontSize={6}
          className="fill-muted-foreground"
        >
          {y}
        </text>
      </g>
    ))}
    <text
      x={FRAME_WIDTH}
      y={FRAME_HEIGHT + 14}
      textAnchor="end"
      fontSize={6}
      className="fill-foreground"
    >
      X →
    </text>
    <text x={-22} y={-0.5} fontSize={6} className="fill-foreground">
      Y ↑
    </text>
    <path
      d={ICARUS_TERRAIN_PATH}
      shapeRendering="crispEdges"
      className="fill-muted-foreground/40"
    />
    {ICARUS_ZEN_AREAS.map((area, index) => (
      <g key={area.monster}>
        <rect
          x={area.x1}
          y={top(area.y2)}
          width={area.x2 - area.x1 + 1}
          height={area.y2 - area.y1 + 1}
          className="fill-gold/20 stroke-gold"
          strokeWidth={0.8}
        />
        <text
          x={area.x2 + 1 + LABEL_GAP}
          y={top((area.y1 + area.y2) / 2) + 3}
          textAnchor="middle"
          fontSize={8}
          fontWeight="bold"
          className="fill-gold"
        >
          {index + 1}
        </text>
      </g>
    ))}
  </svg>
);
