import { data } from './chartData'
import { useState } from 'react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import {
  ArrowRight,
  ArrowUp,
  BottleWine,
  Boxes,
  Droplets,
  Factory,
  Flame,
  Shredder,
  TableProperties,
  ChartSpline,
} from 'lucide-react'
import type { Chart } from './course'

const teal = '#008d80'
const gold = '#efab26'
const colors = [teal, gold, '#7793eb', '#ea8877']
const process = [
  [BottleWine, 'Collection'],
  [Boxes, 'Sorting'],
  [Droplets, 'Washing'],
  [Shredder, 'Shredding'],
  [Flame, 'Melting'],
  [Factory, 'Moulding'],
] as const

function Town({ year }: { year: number }) {
  return (
    <div className="town">
      <b>{year}</b>
      <div className="plan">
        <small>
          <ArrowUp size={14} /> N
        </small>
        <div>
          {year === 2000 ? '🌾' : '🏘️'}
          <span>{year === 2000 ? 'Farmland' : 'Housing'}</span>
        </div>
        <div>
          🏫<span>School</span>
        </div>
        <div className="road">Main road</div>
        <div>
          🌳<span>Park</span>
        </div>
        <div>
          {year === 2000 ? '🏪' : '🚙'}
          <span>{year === 2000 ? 'Market' : 'Car park'}</span>
        </div>
        <div className="river">River</div>
      </div>
    </div>
  )
}

export default function ChartPanel({ kind }: { kind: Chart }) {
  const [showTable, setTable] = useState(false)
  if (kind === 'map')
    return (
      <figure>
        <figcaption>Riverside</figcaption>
        <div className="two-charts">
          <Town year={2000} />
          <Town year={2020} />
        </div>
      </figure>
    )
  if (kind === 'process')
    return (
      <figure>
        <figcaption>Recycling plastic bottles</figcaption>
        <ol className="process">
          {process.map(([Icon, title], index) => (
            <li key={title} style={{ animationDelay: index * 120 + 'ms' }}>
              <Icon size={32} />
              {index + 1}. {title}
              {index < process.length - 1 && <ArrowRight className="between" size={18} />}
            </li>
          ))}
        </ol>
      </figure>
    )

  const { title, labels, rows } = data[kind]
  const points = rows.map(([category, first, second]) => ({ category, first, second }))
  const axes = (
    <>
      <CartesianGrid strokeDasharray="4 5" vertical={false} />
      <XAxis dataKey="category" tickLine={false} axisLine={false} interval={0} />
      <YAxis
        width={36}
        axisLine={false}
        tickLine={false}
        domain={[0, kind === 'access' ? 100 : 'auto']}
      />
      <Tooltip contentStyle={{ borderRadius: 12, borderColor: '#e3ebe9' }} />
      <Legend iconType="circle" iconSize={9} />
    </>
  )
  const line = (i: number) => (
    <Line
      key={i}
      isAnimationActive
      strokeWidth={3}
      dot={{ r: 4, fill: colors[i] }}
      name={labels[i]}
      dataKey={i ? 'second' : 'first'}
      stroke={colors[i]}
    />
  )
  const bar = (i: number) => (
    <Bar
      key={i}
      name={labels[i]}
      dataKey={i ? 'second' : 'first'}
      fill={colors[i]}
      maxBarSize={48}
      radius={[6, 6, 0, 0]}
    />
  )
  return (
    <figure>
      <figcaption>
        {title}
        {kind !== 'table' && (
          <button
            className="icon"
            title={showTable ? 'Xem biểu đồ' : 'Xem bảng số liệu'}
            onClick={() => setTable(!showTable)}
          >
            {showTable ? <ChartSpline /> : <TableProperties />}
          </button>
        )}
      </figcaption>
      {showTable || kind === 'table' ? (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>{kind === 'table' ? 'Library' : kind === 'bar' ? 'Club' : 'Year'}</th>
                {labels.map((l) => (
                  <th key={l}>{l}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row[0]}>
                  {row.map((val, i) => (
                    <td key={i}>{val}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : kind === 'pie' ? (
        <>
          <div className="two-charts">
            {rows.map(([year, ...values]) => (
              <div key={year}>
                <ResponsiveContainer width="100%" height={178}>
                  <PieChart>
                    <Pie
                      data={values.map((value, i) => ({ value, name: labels[i] }))}
                      dataKey="value"
                      outerRadius="95%"
                      labelLine={false}
                      label={({ cx, cy, midAngle = 0, outerRadius, value }) => (
                        <text
                          textAnchor="middle"
                          dominantBaseline="central"
                          fill="#fff"
                          fontWeight="bold"
                          x={cx + outerRadius * 0.67 * Math.cos((-midAngle * Math.PI) / 180)}
                          y={cy + outerRadius * 0.67 * Math.sin((-midAngle * Math.PI) / 180)}
                        >
                          {value}%
                        </text>
                      )}
                    >
                      {colors.map((c) => (
                        <Cell fill={c} key={c} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <b>{year}</b>
              </div>
            ))}
          </div>
          <div className="legend">
            {labels.map((l, i) => (
              <span key={l}>
                <i style={{ background: colors[i] }} />
                {l}
              </span>
            ))}
          </div>
        </>
      ) : kind === 'mixed' ? (
        <div className="two-charts">
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={points}>
              {axes}
              {bar(0)}
            </BarChart>
          </ResponsiveContainer>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={points} margin={{ right: 18 }}>
              {axes}
              {line(1)}
            </LineChart>
          </ResponsiveContainer>
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={258}>
          {kind === 'bar' ? (
            <BarChart data={points}>
              {axes}
              {[0, 1].map(bar)}
            </BarChart>
          ) : (
            <LineChart data={points} margin={{ top: 10, right: 22 }}>
              {axes}
              {[0, 1].map(line)}
            </LineChart>
          )}
        </ResponsiveContainer>
      )}
    </figure>
  )
}
