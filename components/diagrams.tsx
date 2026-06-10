// Architecture diagrams — modern docs style: color-coded node types,
// cylinder shapes for data stores, curved connectors, soft shadows.

type Kind = "channel" | "service" | "data" | "external"

const palette: Record<Kind, { fill: string; stroke: string; text: string; sub: string }> = {
  channel: { fill: "#eaf1fb", stroke: "#8fb0dd", text: "#23436e", sub: "#5a7299" },
  service: { fill: "#fdf3e4", stroke: "#dcb478", text: "#7a5318", sub: "#9c7a44" },
  data: { fill: "#e9f5ee", stroke: "#8ec4a2", text: "#1f5c33", sub: "#4f7d5f" },
  external: { fill: "#f2edfa", stroke: "#b3a0d9", text: "#4a3573", sub: "#75649b" },
}

const wire = "#a8aeb8"

function NodeBox({
  x, y, w, h, title, sub, kind, shadow,
}: {
  x: number; y: number; w: number; h: number
  title: string; sub?: string; kind: Kind; shadow: string
}) {
  const c = palette[kind]
  const cx = x + w / 2
  const cy = y + h / 2
  return (
    <g filter={`url(#${shadow})`}>
      <rect x={x} y={y} width={w} height={h} rx="9" fill={c.fill} stroke={c.stroke} strokeWidth="1.3" />
      <text x={cx} y={sub ? cy - 3 : cy + 4.5} textAnchor="middle" fontSize="12.5" fontWeight="600" fill={c.text}>
        {title}
      </text>
      {sub && (
        <text x={cx} y={cy + 13} textAnchor="middle" fontSize="10.5" fill={c.sub}>
          {sub}
        </text>
      )}
    </g>
  )
}

function Cylinder({
  x, y, w, h, title, sub, shadow,
}: {
  x: number; y: number; w: number; h: number
  title: string; sub?: string; shadow: string
}) {
  const c = palette.data
  const ry = 8
  const cx = x + w / 2
  const bodyCy = y + ry + (h - ry) / 2
  return (
    <g filter={`url(#${shadow})`}>
      <path
        d={`M${x},${y + ry} v${h - 2 * ry} a${w / 2},${ry} 0 0 0 ${w},0 v-${h - 2 * ry}`}
        fill={c.fill}
        stroke={c.stroke}
        strokeWidth="1.3"
      />
      <ellipse cx={cx} cy={y + ry} rx={w / 2} ry={ry} fill={c.fill} stroke={c.stroke} strokeWidth="1.3" />
      <text x={cx} y={sub ? bodyCy - 1 : bodyCy + 5} textAnchor="middle" fontSize="12.5" fontWeight="600" fill={c.text}>
        {title}
      </text>
      {sub && (
        <text x={cx} y={bodyCy + 14} textAnchor="middle" fontSize="10.5" fill={c.sub}>
          {sub}
        </text>
      )}
    </g>
  )
}

function Wire({ id, d }: { id: string; d: string }) {
  return (
    <path d={d} fill="none" stroke={wire} strokeWidth="1.6" strokeLinecap="round" markerEnd={`url(#${id}-arrow)`} />
  )
}

function Defs({ id }: { id: string }) {
  return (
    <defs>
      <marker id={`${id}-arrow`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
        <path d="M0,1.5 L8,5 L0,8.5 Z" fill={wire} />
      </marker>
      <filter id={`${id}-shadow`} x="-20%" y="-20%" width="140%" height="160%">
        <feDropShadow dx="0" dy="1.5" stdDeviation="2" floodColor="#1a1a1a" floodOpacity="0.10" />
      </filter>
    </defs>
  )
}

const svgClass = "w-full max-w-[560px] my-6"

export function NemorisDiagram() {
  const id = "nem"
  const sh = `${id}-shadow`
  return (
    <svg viewBox="0 0 560 175" className={svgClass} role="img" aria-label="NEMORIS architecture diagram">
      <Defs id={id} />
      <Wire id={id} d="M127,64 C145,64 150,64 166,64" />
      <Wire id={id} d="M332,52 C362,48 372,46 398,44" />
      <Wire id={id} d="M251,94 L251,112" />
      <Wire id={id} d="M470,110 L470,80" />
      <NodeBox shadow={sh} kind="channel" x={10} y={40} w={117} h={48} title="WhatsApp" sub="users" />
      <NodeBox shadow={sh} kind="service" x={172} y={36} w={158} h={56} title="Agent runtime" sub="TypeScript plugin" />
      <Cylinder shadow={sh} x={404} y={12} w={132} h={62} title="PostgreSQL" sub="pgvector memory" />
      <Cylinder shadow={sh} x={196} y={116} w={110} h={48} title="Redis" />
      <NodeBox shadow={sh} kind="channel" x={404} y={116} w={132} h={44} title="Web dashboard" />
      <text x={478} y={99} textAnchor="start" fontSize="10" fill="#6b6b6b">
        read-only · RLS
      </text>
    </svg>
  )
}

export function ParentalDiagram() {
  const id = "par"
  const sh = `${id}-shadow`
  return (
    <svg viewBox="0 0 560 185" className={svgClass} role="img" aria-label="Parental-control platform architecture diagram">
      <Defs id={id} />
      <Wire id={id} d="M134,88 C155,88 160,88 180,88" />
      <Wire id={id} d="M292,72 C330,58 336,42 362,35" />
      <Wire id={id} d="M292,88 C320,88 336,89 362,89" />
      <Wire id={id} d="M292,104 C330,118 336,138 362,144" />
      <NodeBox shadow={sh} kind="channel" x={10} y={62} w={124} h={52} title="Child device" sub="Flutter" />
      <NodeBox shadow={sh} kind="service" x={186} y={62} w={106} h={52} title="Go API" />
      <NodeBox shadow={sh} kind="service" x={368} y={10} w={182} h={48} title="Rules engine" sub="block · warn · allow" />
      <NodeBox shadow={sh} kind="external" x={368} y={70} w={182} h={38} title="AI chat classifier" />
      <Cylinder shadow={sh} x={368} y={122} w={182} h={52} title="Event timeline" sub="Cassandra" />
    </svg>
  )
}

export function BgcDiagram() {
  const id = "bgc"
  const sh = `${id}-shadow`
  return (
    <svg viewBox="0 0 560 160" className={svgClass} role="img" aria-label="Background-check SaaS architecture diagram">
      <Defs id={id} />
      <Wire id={id} d="M158,37 C196,37 206,58 230,68" />
      <Wire id={id} d="M158,123 C196,123 206,104 230,94" />
      <Wire id={id} d="M360,68 C396,58 402,44 422,39" />
      <Wire id={id} d="M360,94 C396,104 402,114 422,119" />
      <NodeBox shadow={sh} kind="channel" x={10} y={16} w={148} h={42} title="HR client portal" />
      <NodeBox shadow={sh} kind="channel" x={10} y={102} w={148} h={42} title="Operator portal" />
      <NodeBox shadow={sh} kind="service" x={234} y={58} w={124} h={48} title="API" sub="JWT · RBAC" />
      <NodeBox shadow={sh} kind="external" x={426} y={16} w={124} h={42} title="Credit bureau" />
      <Cylinder shadow={sh} x={426} y={98} w={124} h={50} title="PostgreSQL" />
    </svg>
  )
}

export const diagramBySlug: Record<string, () => React.ReactNode> = {
  nemoris: NemorisDiagram,
  "parental-control": ParentalDiagram,
  "background-check": BgcDiagram,
}
