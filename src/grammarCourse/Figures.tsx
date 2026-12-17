import { useState } from 'react'

export function Books() {
  return (
    <svg aria-hidden="true" viewBox="0 0 310 210" className="gc-books">
      <defs>
        <linearGradient id="spine">
          <stop stopColor="#048477" />
          <stop offset="1" stopColor="#08ae94" />
        </linearGradient>
        <linearGradient id="pages">
          <stop stopColor="#ffdea0" />
          <stop offset="1" stopColor="#fff6dd" />
        </linearGradient>
      </defs>
      <circle cx="155" cy="109" r="94" fill="#42e0bd" opacity=".12" />
      <circle
        cx="155"
        cy="109"
        r="82"
        fill="none"
        stroke="#b7fff0"
        opacity=".42"
        strokeDasharray="2 6"
      />
      <ellipse cx="155" cy="177" rx="125" ry="10" fill="#002d2a" opacity=".27" />
      <g transform="translate(61 137)">
        <rect width="189" height="40" rx="8" fill="#003431" />
        <rect x="3" y="3" width="185" height="31" rx="5" fill="url(#spine)" />
        <path d="M18 3v31m7-31v31m142-31v31" stroke="#ffda7c" />
        <text x="94" y="24" textAnchor="middle" fill="white" fontSize="15" letterSpacing="3">
          IELTS
        </text>
      </g>
      <g transform="translate(44 102)">
        <path d="M178 3H16Q-3 16 15 34H178" fill="url(#pages)" stroke="#ffc76a" strokeWidth="5" />
        <path d="M22 12H172M20 21H172" stroke="#e1b270" opacity=".7" />
        <path d="M112 5h18v44l-9-8-9 8z" fill="#e17d4a" />
      </g>
      <g transform="translate(58 62) rotate(-5 93 40)">
        <rect width="182" height="42" rx="6" fill="#013e38" />
        <rect width="182" height="38" rx="6" fill="url(#spine)" />
        <path d="M13 1v36m6-36v36m141-36v36m5-36v36" stroke="#ffda7c" />
        <text
          x="89"
          y="27"
          fontSize="23"
          fill="white"
          fontFamily="Georgia,serif"
          textAnchor="middle"
          fontStyle="italic"
        >
          Grammar
        </text>
      </g>
      <g transform="translate(199 123) rotate(-29)">
        <path d="M0 0l-10-26v-84q10-12 20 0v84z" fill="#ffcd5d" />
        <path d="M0 0l-10-26h20z" fill="#ffe8b9" />
        <path d="M0 0l-4-11h8z" fill="#0b3534" />
        <path d="M0-26v-72" stroke="#d7962d" strokeWidth="6" />
        <path d="M-10-96h20" stroke="#fff0c9" strokeWidth="7" />
      </g>
      {[
        [68, 33],
        [263, 105],
        [25, 78],
        [167, 22],
      ].map(([x, y], i) => (
        <path
          key={i}
          fill="#ffdb85"
          transform={'translate(' + x + ' ' + y + ') scale(' + (i % 2 ? 0.63 : 1) + ')'}
          d="M0-12Q1-1 10 0Q1 1 0 12Q-1 1-10 0Q-1-1 0-12"
        />
      ))}
    </svg>
  )
}

const figures = {
  leisure: {
    title: 'Free time activities of older Europeans',
    labels: ['1980s', '1990s', '2000s', '2010s'],
    series: ['Reading', 'Hiking', 'Theatre', 'Playing sport', 'Surfing the Internet'],
    data: [
      [30, 40, 20, 60],
      [20, 40, 60, 80],
      [50, 30, 40, 45],
      [60, 65, 70, 65],
      [5, 10, 15, 50],
    ],
    step: 20,
  },
  employment: {
    title: 'Part-time workers in the United Kingdom',
    labels: ['England', 'N. Ireland', 'Scotland', 'Wales'],
    series: ['1980', '2010'],
    data: [
      [26, 17, 12, 34],
      [33, 15, 20, 38],
    ],
    step: 10,
  },
}
const ink = ['#1479bc', '#00826c', '#b54e44', '#774bb4', '#bf7906']
export function Chart({ figure }: { figure: keyof typeof figures }) {
  const { title, labels, series, data, step } = figures[figure]
  const [selected, select] = useState<number>()
  const x = (i: number) => 86 + 103 * i
  const y = (v: number) => 217 - (v / step) * 48
  return (
    <figure className="gc-chart">
      <figcaption>{title} (%)</figcaption>
      <svg viewBox="0 0 460 255" role="img" aria-label={title}>
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i}>
            <text x="32" y={222 - i * 48} textAnchor="end">
              {step * i}
            </text>
            <path stroke="#d1e4e1" d={'M40 ' + (217 - i * 48) + 'h407'} />
          </g>
        ))}
        {labels.map((l, i) => (
          <text key={l} x={x(i)} y="241" textAnchor="middle">
            {l}
          </text>
        ))}
        {data.map((values, j) => (
          <g key={j} fill={ink[j]} opacity={selected === undefined || selected === j ? 1 : 0.12}>
            {figure === 'leisure' && (
              <polyline
                fill="none"
                stroke={ink[j]}
                style={{ strokeWidth: 3 }}
                points={values.map((v, i) => x(i) + ',' + y(v)).join(' ')}
              />
            )}
            {values.map((v, i) => (
              <g key={i}>
                <title>{series[j] + ' · ' + labels[i] + ' · ' + v + '%'}</title>
                {figure === 'leisure' ? (
                  <circle cx={x(i)} cy={y(v)} r={5} stroke="white" />
                ) : (
                  <rect x={x(i) + j * 32 - 30} y={y(v)} width="28" height={217 - y(v)} rx="3" />
                )}
                {selected === j && (
                  <text
                    x={x(i) + (figure === 'leisure' ? 0 : j * 32 - 16)}
                    y={y(v) - 9}
                    textAnchor="middle"
                    fontWeight="bold"
                  >
                    {v}%
                  </text>
                )}
              </g>
            ))}
          </g>
        ))}
      </svg>
      <div>
        {series.map((s, i) => (
          <button
            aria-pressed={selected === i}
            key={s}
            onClick={() => select(selected === i ? undefined : i)}
          >
            <i style={{ background: ink[i] }} />
            {s}
          </button>
        ))}
      </div>
      <small>
        {figure === 'employment' ? 'Số liệu xấp xỉ. ' : ''}Chọn chú giải để xem từng chuỗi số liệu.
      </small>
    </figure>
  )
}
export function Forest() {
  return (
    <svg
      className="gc-forest"
      viewBox="0 0 440 300"
      role="img"
      aria-label="Bốn vị trí cần điền trên sơ đồ các tầng rừng mưa nhiệt đới"
    >
      <defs>
        <linearGradient id="forestSky" x2="0" y2="1">
          <stop stopColor="#dff6fc" />
          <stop offset="1" stopColor="#f9efcc" />
        </linearGradient>
      </defs>
      <rect width="440" height="300" rx="12" fill="url(#forestSky)" />
      <circle fill="#ffd78a" cx="72" cy="50" r="28" />
      <path fill="#7b6635" d="M0 257Q180 238 440 250V300H0Z" />
      {[
        [232, 66, 192],
        [122, 135, 119],
        [298, 139, 115],
        [191, 140, 114],
        [233, 195, 62],
        [98, 220, 32],
        [325, 226, 30],
      ].map(([x, y, h], i) => (
        <g key={x} transform={'translate(' + x + ' ' + y + ')'}>
          <path d={'M-6 ' + h + 'L-2 22l-20-22 22 15 24-15-21 22L6 ' + h} fill="#72512c" />
          <g
            fill={['#0a695e', '#238657', '#299068', '#146e53', '#508846', '#6c9e4b', '#619552'][i]}
          >
            <ellipse rx={h * 0.44} ry={h * 0.14} />
            <ellipse cy={-h * 0.1} rx={h * 0.28} ry={h * 0.13} />
          </g>
        </g>
      ))}
      <rect y="154" width="440" height="102" fill="#104828" opacity=".15" />
      <g fill="#193a33" fontWeight="600" fontSize="14">
        {[
          [4, 370, 42, 'Emergent'],
          ['', 60, 103, 'Canopy'],
          [3, 65, 175, '…'],
          [2, 364, 210, 'Shrubs'],
          [1, 82, 275, 'Floor'],
        ].map(([n, x, y, name]) => (
          <g key={name} transform={'translate(' + x + ' ' + y + ')'}>
            <rect x="-55" y="-15" rx="14" width="110" height="30" fill="#fff" />
            <text textAnchor="middle" y="5">
              {n ? n + ' · ' : ''}
              {name}
            </text>
          </g>
        ))}
      </g>
    </svg>
  )
}
