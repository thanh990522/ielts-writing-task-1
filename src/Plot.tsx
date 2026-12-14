import { useState } from 'react'
import {
  Bar,
  Cell,
  ComposedChart,
  CartesianGrid,
  Line,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import {
  ArrowDown,
  BookOpen,
  ChartSpline,
  TableProperties,
  Recycle,
  Layers,
  Truck,
  Factory,
  Droplets,
  Eraser,
  Satellite,
  Monitor,
  Radio,
  CloudSun,
} from 'lucide-react'
import { plots, type Graph, type Panel } from './plots'
import { lazy, Suspense } from 'react'
import type { CourseLesson } from './course'
const Pages = lazy(() => import('./Original').then((module) => ({ default: module.BookPages })))
const colors = ['#008e80', '#efa921', '#5177cd', '#d86469', '#9264bf', '#55b6cf', '#d48a54', '#6c9e41']
function Diagram({ name }: { name: string }) {
  if (name === 'map')
    return (
      <div className="village">
        <svg
          role="img"
          aria-label="Bốn giai đoạn phát triển bên đường bộ và đường sắt"
          viewBox="0 0 400 260"
        >
          <rect width="400" height="260" rx="14" fill="#edf7f3" />
          <path d="M98 138Q163 76 151 133L133 143Z" fill={colors[0]} />
          <path d="M92 172L158 188L91 235L62 233Z" fill={colors[1]} />
          <path d="M20 119L81 161L48 231Q22 235 20 119M160 187L232 188L109 234Z" fill={colors[2]} />
          <path
            d="M212 54Q199 25 263 37L272 77Q234 81 212 54M308 36Q379 33 383 98L312 74ZM225 171Q242 139 263 159L261 173ZM295 171L309 128L354 183ZM286 187L331 191L351 223L273 232Z"
            fill={colors[3]}
          />
          <g stroke="#556167" strokeWidth="5" fill="none">
            <path d="M58 248Q91 171 114 115T150 6M75 6C206 38 142 99 287 84Q340 83 393 128" />
            <path stroke="#9b6f39" strokeWidth="7" d="M275 0Q310 96 248 258" />
            <path stroke="#fff" strokeWidth="2" d="M275 0Q310 96 248 258" />
            <circle cx="289" cy="85" r="8" fill="white" />
            <path strokeDasharray="8 3" stroke="#253941" d="M0 96C123 248 269 132 400 212" />
          </g>
          <circle cx="82" cy="165" r="5" />
          <g fontSize="11" fill="#142e2c" fontWeight="600">
            <text x="65" y="156">
              Station
            </text>
            <text x="155" y="115">
              Chorleywood Park
            </text>
            <text x="175" y="131">
              &amp; Golf Course
            </text>
            <text x="20" y="47">
              Main road
            </text>
            <text x="302" y="24">
              Motorway
            </text>
            <text x="165" y="219">
              Railway
            </text>
          </g>
        </svg>
        <div className="plot-key">
          {['1868–1883', '1883–1922', '1922–1970', '1970–1994'].map((t, i) => (
            <span key={t}>
              <i style={{ background: colors[i] }} />
              {t}
            </span>
          ))}
        </div>
        <small>Sơ đồ minh họa · Railway 1909 · Motorway 1970</small>
      </div>
    )
  if (name === 'bracket')
    return (
      <svg viewBox="0 0 420 282" role="img" aria-label="Sơ đồ phân nhánh tám đội">
        {[8, 4, 2, 1].map((count, round) =>
          Array.from({ length: count }, (_, i) => {
            const x = round * 110,
              y = ((i + 0.5) * 280) / count
            return (
              <g key={i} className="team">
                {round > 0 && (
                  <path
                    fill="none"
                    stroke="#98bcb5"
                    strokeWidth="2"
                    d={
                      'M' +
                      (x - 31) +
                      ' ' +
                      (y - 70 / count) +
                      'L' +
                      x +
                      ' ' +
                      y +
                      'L' +
                      (x - 31) +
                      ' ' +
                      (y + 70 / count)
                    }
                  />
                )}
                <rect fill={colors[round]} x={x} y={y - 12} width="80" height="24" rx="6" />
                <text
                  x={x + 40}
                  y={y + 5}
                  fontSize="13"
                  fill={round === 1 ? '#3e350c' : 'white'}
                  textAnchor="middle"
                >
                  {round === 0 ? 'Team ' + (i + 1) : round === 3 ? 'Winner' : 'Round ' + round}
                </text>
              </g>
            )
          }),
        )}
      </svg>
    )
  const steps =
    name === 'paper'
      ? ([
          ['Waste paper collection', 'Public paper banks and businesses', Recycle],
          ['Sorting by hand', 'Grading and removal of unsuitable paper', Layers],
          ['Transportation', 'Delivery to paper mill', Truck],
          ['Cleaning', 'Pulping and removal of staples and other materials', Droplets],
          ['De-inking', 'Removal of inks and glues', Eraser],
          ['Paper making machine', 'Manufacture of usable paper', Factory],
        ] as const)
      : ([
          ['Incoming information', 'Satellite · Radar · Drifting buoy', Satellite],
          ['Analysis and forecasting', 'Satellite photo · Radar screen · Synoptic chart', CloudSun],
          ['Preparing the broadcast', 'Computer', Monitor],
          ['Broadcast', 'TV newsreader · Radio · Recorded announcement', Radio],
        ] as const)
  return (
    <div className="flow">
      {steps.map(([label, caption, Icon], i) => (
        <div key={label} style={{ animationDelay: i * 100 + 'ms' }}>
          {i > 0 && <ArrowDown size={15} />}
          <div>
            <Icon size={22} />
            <span>
              <b>{label}</b>
              <br />
              {caption}
            </span>
          </div>
        </div>
      ))}
    </div>
  )
}
function Rows({ rows, legend = false }: { rows: (number | string)[][]; legend?: boolean }) {
  return (
    <div className="data-scroll">
      <table>
        <thead>
          <tr>
            {rows[0].map((cell) => (
              <th key={cell}>{cell}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.slice(1).map(([name, ...cells], i) => (
            <tr key={name}>
              <th>
                {legend && <i style={{ background: colors[i] }} />}
                {name}
              </th>
              {cells.map((val, j) => (
                <td key={j}>{val}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
function DataPlot({ graph }: { graph: Graph }) {
  const { kind, labels, series, approx } = graph
  const keys = Object.keys(series)
  const [tabular, set] = useState(false)
  const stacked = kind === 'stacked',
    horizontal = stacked || kind === 'horizontal'
  const data = labels.map((label, i) => ({
    label,
    ...Object.fromEntries(keys.map((key) => [key, series[key][i]])),
  }))
  const rows = [
    ['', ...keys],
    ...labels.map((label, i) => [
      label,
      ...keys.map((key) => series[key][i] + (kind === 'pie' ? '%' : '')),
    ]),
  ]
  const palette = stacked ? ['#e9ae30', '#91aabe', '#bd7254'] : colors
  const axis = { tickLine: false, axisLine: false, tick: { fill: '#46605f', fontSize: 11 } }
  return (
    <>
      {kind === 'pie' ? (
        <>
          <div className="pies">
            {keys.map((k) => (
              <div key={k}>
                <PieChart width={116} height={116}>
                  <Pie data={data} dataKey={k} nameKey="label" outerRadius={53} animationDuration={650}>
                    {labels.map((l, i) => (
                      <Cell key={l} fill={colors[i]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
                <b>{k}</b>
              </div>
            ))}
          </div>
          <Rows rows={rows} legend />
        </>
      ) : tabular ? (
        <Rows rows={rows} />
      ) : (
        <>
          <ResponsiveContainer width="100%" height={stacked ? 380 : 258} minWidth={0}>
            <ComposedChart
              data={data}
              layout={horizontal ? 'vertical' : 'horizontal'}
              margin={{ top: 14, left: 0, right: 18, bottom: 5 }}
            >
              <CartesianGrid
                stroke="#e2edec"
                strokeDasharray="4 4"
                horizontal={!horizontal}
                vertical={horizontal}
              />
              {horizontal ? (
                <>
                  <XAxis {...axis} type="number" />
                  <YAxis
                    {...axis}
                    width={stacked ? 99 : 118}
                    dataKey="label"
                    type="category"
                    interval={0}
                  />
                </>
              ) : (
                <>
                  <XAxis
                    {...axis}
                    dataKey="label"
                    minTickGap={8}
                    interval="preserveStartEnd"
                    height={kind === 'bar' ? 62 : 32}
                    angle={kind === 'bar' ? -32 : 0}
                    textAnchor={kind === 'bar' ? 'end' : 'middle'}
                  />
                  <YAxis
                    {...axis}
                    width={46}
                    tickFormatter={(n) => (n >= 10000 ? n / 1000 + 'k' : n)}
                  />
                </>
              )}
              <Tooltip
                contentStyle={{ fontSize: 12, borderRadius: 8 }}
                cursor={{ stroke: '#b4d3cc', fill: '#9ad8d529' }}
              />
              {keys.map((key, i) =>
                kind === 'line' || (kind === 'mixed' && i > 0) ? (
                  <Line
                    key={key}
                    dataKey={key}
                    stroke={palette[i]}
                    strokeWidth={2.8}
                    dot={{ r: 2.8, strokeWidth: 1.5, fill: 'white' }}
                    animationDuration={750}
                  />
                ) : (
                  <Bar
                    key={key}
                    dataKey={key}
                    stackId={stacked ? 'total' : undefined}
                    fill={palette[i]}
                    maxBarSize={40}
                    radius={stacked ? 0 : horizontal ? [0, 4, 4, 0] : [4, 4, 0, 0]}
                    animationDuration={600}
                  >
                    {graph.title.startsWith('3 ·') &&
                      ['#8a5db0', '#df585d', '#f1c43f', '#1f9a76', '#f48641'].map((c) => (
                        <Cell key={c} fill={c} />
                      ))}
                  </Bar>
                ),
              )}
            </ComposedChart>
          </ResponsiveContainer>
          <div className="plot-key">
            {keys.map((k, i) => (
              <span key={k}>
                <i style={{ background: palette[i] }} />
                {k}
              </span>
            ))}
          </div>
        </>
      )}
      <div className="plot-footer">
        {approx && <small>Giá trị xấp xỉ đọc từ hình gốc.</small>}
        {kind !== 'pie' && (
          <button className="text" onClick={() => set(!tabular)}>
            {tabular ? (
              <>
                <ChartSpline /> Biểu đồ
              </>
            ) : (
              <>
                <TableProperties /> Số liệu
              </>
            )}
          </button>
        )}
      </div>
    </>
  )
}
function Picture({ data }: { data: Panel }) {
  return (
    <figure className="book-figure">
      <figcaption>{data.title}</figcaption>
      {data.kind === 'diagram' ? (
        <Diagram name={data.drawing} />
      ) : data.kind === 'table' ? (
        <Rows rows={data.rows} />
      ) : (
        <DataPlot graph={data} />
      )}
    </figure>
  )
}
// Printed page for each exercise when a lesson spans several figures or worksheets.
const pageFor: Record<string, number[]> = {
  '1-1': [13, 14, 14, 14, 15, 15],
  '1-3': [21, 22, 22, 23, 23],
  '1-4': [26, 26, 26, 26, 26, 26, 27],
  '2-1': [27, 28],
  '2-3': [31],
  '2-5': [33, 33, 34, 34, 35, 35],
  '3-1': [39, 39, 39, 39, 39, 40, 40],
  '3-2': [40, 41, 42],
  '3-3': [45, 47, 47],
  '3-4': [49, 49, 50],
  '3-5': [52],
  '3-6': [53, 54, 54, 55],
  '3-7': [56, 56, 57, 57, 58, 58, 59],
  '4-1': [64],
  '4-2': [65],
  '4-3': [66],
  '4-5': [67],
  '4-6': [68, 68, 68, 69],
  '4-7': [69, 69, 70],
  '4-8': [70, 71],
  '5-1': [76],
  '5-2': [76, 77],
  '5-3': [79],
  '6-2': [82, 83],
  '6-3': [83, 84],
  '7-1': [87],
  '7-2': [88, 89],
  '7-3': [88],
  '7-4': [89, 89, 89, 90],
  '8-1': [91],
  '8-2': [91, 91, 91, 92],
  '8-3': [92, 92, 92, 93],
  '8-4': [94, 94, 94, 94, 95, 95, 96],
  '9-1': [99, 99, 99, 99, 99, 99, 100],
  '9-2': [101],
  '9-3': [102, 103],
  '9-4': [103, 104],
}
export default function Illustration({
  lesson,
  plot,
  question,
}: {
  lesson: CourseLesson
  plot?: string
  question?: number
}) {
  const lookup = pageFor[lesson.id]
  const [selection, select] = useState(plot || lesson.plots?.[0] || '')
  const [page, setPage] = useState(
    question != null && lookup ? lookup[Math.min(lookup.length - 1, question)] : lesson.pages![0],
  )
  const figures = lesson.plots || []
  return (
    <div className="illustration">
      <div className="illustration-bar">
        {figures.length > 0 && (
          <label className="plot-select">
            <ChartSpline size={17} />
            <select
              aria-label="Chọn hình minh họa"
              value={selection}
              onChange={(e) => select(e.target.value)}
            >
              <option value="" disabled>
                Hình minh họa
              </option>
              {figures.map((name, i) => (
                <option key={name} value={name}>
                  {'Hình ' +
                    (i + 1) +
                    ' / ' +
                    figures.length +
                    ' · ' +
                    plots[name][0].title.replace(/^\d · /, '')}
                </option>
              ))}
            </select>
          </label>
        )}
        {figures.length > 0 ? (
          <button className="text" onClick={() => select(selection ? '' : plot || figures[0])}>
            {selection ? (
              <>
                <BookOpen /> Sách gốc
              </>
            ) : (
              <>
                <ChartSpline /> Xem hình
              </>
            )}
          </button>
        ) : (
          <b>Trang sách gốc</b>
        )}
      </div>
      {selection ? (
        <>
          {plots[selection].map((p) => (
            <Picture key={p.title} data={p} />
          ))}
          {selection === 'online' && (
            <small>Hình ghi 2005 và 2010. Đề bài in mốc 2007 và 2009. Xem trang 30 để đối chiếu.</small>
          )}
          {figures.length > 1 && (
            <nav className="plot-buttons">
              {figures.map((name, i) => (
                <button
                  title={plots[name][0].title}
                  className={selection === name ? 'current' : ''}
                  key={name}
                  onClick={() => select(name)}
                >
                  {i + 1}
                </button>
              ))}
            </nav>
          )}
        </>
      ) : (
        <Suspense fallback={<p>Đang mở sách…</p>}>
          <Pages list={lesson.pages} page={page} onChange={setPage} />
        </Suspense>
      )}
    </div>
  )
}
