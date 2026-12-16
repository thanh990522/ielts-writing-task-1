import { lazy, memo, Suspense } from 'react'
import {
  Lightbulb,
  Quote,
  ChartNoAxesCombined,
  Target,
  PenLine,
  Clock3,
  ChevronRight,
} from 'lucide-react'
import { BandTable } from './BandTable'
import { recurring, type Part, type visual } from './blocks'

const Chart = lazy(() => import('../Plot'))
export const Figure = memo(function Figure({ name, index }: { name: string; index?: number }) {
  return (
    <Suspense fallback={<div className="drawing-placeholder">Đang tải biểu đồ…</div>}>
      <Chart name={name} index={index} />
    </Suspense>
  )
})

const types = [
  ['Biểu đồ đường', 'Line graph'],
  ['Biểu đồ cột', 'Bar chart'],
  ['Biểu đồ tròn', 'Pie chart'],
  ['Bảng biểu', 'Table'],
  ['Quy trình', 'Process'],
  ['Bản đồ', 'Map'],
]
const drawing = [
  <>
    <path d="M5 47 34 31 52 39 91 8V54H5" fill="#cef1e7" />
    <path className="trace" d="M5 47 34 31 52 39 91 8" />
    {[
      [5, 47],
      [34, 31],
      [52, 39],
      [91, 8],
    ].map(([x, y]) => (
      <circle key={x} cx={x} cy={y} r={4} fill={x === 91 ? '#ffbb3c' : '#008979'} />
    ))}
  </>,
  <>
    {[24, 40, 31, 50, 38].map((h, i) => (
      <rect
        key={i}
        x={7 + 17 * i}
        y={55 - h}
        width={12}
        height={h}
        rx={3}
        fill={['#85dfcb', '#008979', '#85dfcb', '#f8b82c', '#008979'][i]}
      />
    ))}
  </>,
  <g transform="translate(48,30)">
    <circle r={26} fill="#008979" />
    <path d="M0 0V-26 A26 26 0 0 1 25 7Z" fill="#f8b82c" />
    <path d="M0 0 25 7A26 26 0 0 1 -19 18Z" fill="#88e1ce" />
  </g>,
  <>
    <rect x={8} y={6} width={80} height={48} rx={5} fill="#90e0d1" />
    <path d="M8 19V11Q8 6 13 6H83Q88 6 88 11V19Z" fill="#008979" />
    <path fill="#ffcc5b" d="M8 31H37V43H8Z" />
    <path stroke="#fff" strokeWidth={3} d="M37 6V54M62 6V54M8 19H88M8 31H88M8 43H88" />
  </>,
  <>
    <path d="M17 16H78V44H17" stroke="#82d8c7" strokeWidth={4} strokeDasharray="6 3" fill="none" />
    <circle cx={17} cy={16} r={12} fill="#f8b82c" />
    <circle cx={78} cy={16} r={12} fill="#008979" />
    <circle cx={78} cy={44} r={12} fill="#77d6be" />
    <circle cx={17} cy={44} r={12} fill="#008979" />
    <path d="M47 11 52 16 47 21M50 39 45 44 50 49" fill="none" stroke="#00675b" strokeWidth={3} />
  </>,
  <>
    <path fill="#b1ebde" d="M6 14 34 5 62 14 90 5V46L62 55 34 46 6 55Z" />
    <path fill="#68cbba" d="M34 5 62 14V55L34 46Z" />
    <path stroke="#fff" strokeWidth="5" d="M6 29 34 22 62 39 90 26" fill="none" />
    <path fill="#007766" d="M64 35Q40 6 64 5Q88 6 64 35" />
    <circle cx={64} cy={16} r={6} fill="#ffc449" />
  </>,
]
const trends = [
  [
    'Xu hướng tăng',
    'Upward trend',
    'rise, increase, grow, soar, climb, jump…',
    'M4 49 30 33 47 36 91 7',
  ],
  [
    'Xu hướng giảm',
    'Downward trend',
    'fall, decline, drop, reduce, plummet…',
    'M4 8 31 28 44 24 91 49',
  ],
  [
    'Ổn định / Không đổi',
    'Stable trend',
    'remain stable, level off, reach a plateau',
    'M4 49 29 17H91',
  ],
  ['Dao động', 'Fluctuation', 'fluctuate, vary', 'M4 46 23 15 40 40 59 8 76 42 91 18'],
]
const outline = [
  [
    'Mở bài · Introduction',
    'Giới thiệu biểu đồ',
    'Viết một câu để giới thiệu về nội dung của biểu đồ bằng cách diễn giải lại câu hỏi.',
  ],
  [
    'Khái quát · Overview',
    'Mô tả hai đặc điểm chính của biểu đồ',
    'Viết về xu hướng chung, số liệu nhỏ nhất hoặc lớn nhất và so sánh sự thay đổi hay độ chênh lệch lớn nhất giữa các số liệu.',
  ],
  ['Thân bài · Body', 'Mô tả chi tiết biểu đồ', 'Viết hai đoạn mô tả chi tiết số liệu.'],
]
export function Visual({ name }: { name: ReturnType<typeof visual>['name'] }) {
  switch (name) {
    case 'requirements':
      return (
        <div className="requirements">
          <div>
            <PenLine />
            <span>
              <b>150 từ</b>Tối thiểu
            </span>
          </div>
          <div>
            <Clock3 />
            <span>
              <b>20 phút</b>Thời gian gợi ý
            </span>
          </div>
          <div>
            <Target />
            <span>
              <b>4 tiêu chí</b>Trọng số bằng nhau
            </span>
          </div>
        </div>
      )
    case 'bands':
      return <BandTable />
    case 'types':
      return (
        <div className="mini-charts">
          {types.map(([vi, en], i) => (
            <div key={en}>
              <svg aria-hidden viewBox="0 0 96 60">
                {drawing[i]}
              </svg>
              <b>{vi}</b>
              <small>{en}</small>
            </div>
          ))}
        </div>
      )
    case 'trends':
      return (
        <div className="mini-charts trends">
          {trends.map(([vi, en, verbs, d]) => (
            <div key={en}>
              <svg aria-hidden viewBox="0 0 96 60">
                <path d="M4 9V53H92" stroke="#addacf" fill="none" />
                <path className="trace" d={d} />
              </svg>
              <b>{vi}</b>
              <small>{en}</small>
              <p>{verbs}</p>
            </div>
          ))}
        </div>
      )
    case 'outline':
      return (
        <ol className="read-list outline-list">
          {outline.map(([title, intro, text]) => (
            <li key={title}>
              <div>
                <b>{title}</b>
                <strong>{intro}</strong>
                {text}
              </div>
            </li>
          ))}
        </ol>
      )
    case 'fraction':
      return (
        <div className="fraction-diagram">
          <svg viewBox="0 0 200 200" aria-hidden>
            <circle cx="100" cy="100" r="97" fill="#007e71" />
            <circle cx="100" cy="119" r="63" fill="#ffcd64" />
            <g fontSize={13} textAnchor="middle" fontWeight={700}>
              <text x="100" y="42" fill="white">
                UK population
              </text>
              <text x="100" y="112" fill="#053832">
                Internet users
              </text>
              <text x="100" y="138">
                A
              </text>
              <text x="100" y="25" fill="white">
                B
              </text>
            </g>
          </svg>
          <div>
            <b>Proportion = Fraction = A/B</b>
            <p>
              <strong>Proportion of A in B</strong>
              <br />
              Proportion of Internet users in the total UK population.
            </p>
            <p>
              <strong>Proportion of B who (…) A</strong>
              <br />
              Proportion of the UK population who used the Internet.
            </p>
          </div>
        </div>
      )
    case 'time':
      return (
        <div className="book-time">
          {[
            ['January 1990', 'Quá khứ', 'Một điểm trong quá khứ'],
            ['Không có mốc', 'Hiện tại đơn', 'Không nêu thời gian'],
            ['2045', 'Tương lai', 'Dự đoán cho tương lai'],
          ].map(([date, tense, tip]) => (
            <div key={date}>
              <small>{date}</small>
              <b>{tense}</b>
              {tip}
            </div>
          ))}
        </div>
      )
  }
}

const cues =
  /\b(increase(?:d|s)?|climb(?:ed)?|rise|rose|grew|grow(?:th)?|jump(?:ed)?|go up|went up|recover(?:ed|y)?|surge(?:d)?|soar(?:ed)?|improve(?:d)?|drop(?:ped|s)?|go down|went down|plunge(?:d)?|dip(?:ped)?|fall|fell|decline(?:d)?|decrease(?:d)?|plummet(?:ed)?|reduction|overall|whereas|while|compared (?:to|with)|by contrast|however|respectively|in contrast|on the other hand|from|between|by|to|during|over|how (?:much|many)|the (?:number|amount|proportion|percentage) of)\b|\b\d+(?:[.,]\d+)*%/gi
const essayCues =
  /\b(although|even though|while|however|by contrast|despite|admittedly|rather than|whereas|on the other hand|because of|because|as a result|consequently|therefore|for example|for instance|such as|in addition|in conclusion|in summary|to sum up|in short|in my (?:opinion|view)|I (?:believe|support|oppose|agree|disagree|consider|prefer)|to what extent|do you agree or disagree|discuss both views|give your own opinion|advantages and disadvantages|outweigh|why|what measures|should|provided that|only when)\b/gi
export function highlighted(value: string, essay = false) {
  const result = []
  let start = 0
  for (const hit of value.matchAll(essay ? essayCues : cues)) {
    const word = hit[0]
    const tone = essay
      ? /^(?:because|for example|for instance|such as|as a result|therefore|consequently)$/i.test(
          word,
        )
        ? 'up'
        : /^(?:although|admittedly|despite|even though|while|however|by contrast|whereas|on the other hand)$/i.test(
              word,
            )
          ? 'phrase'
          : 'prep'
      : /^(increase|climb|rise|rose|grew|grow(?:th)?|jump(?:ed)?|go up|went up|recover(?:ed|y)?|surg|soar|improv)/i.test(
            word,
          )
        ? 'up'
        : /^(go down|went down|plunge|dip|drop|fall|fell|declin|decreas|plummet|reduction)/i.test(
              word,
            )
          ? 'down'
          : /^(from|between|by$|to|during|over$)/i.test(word)
            ? 'prep'
            : 'phrase'
    result.push(
      value.slice(start, hit.index),
      <mark className={'ink-' + tone} key={hit.index}>
        {word}
      </mark>,
    )
    start = hit.index + word.length
  }
  return [...result, value.slice(start)]
}
function emphasis(text: string, color = false) {
  return text
    .split('**')
    .map((p, i) => (i % 2 ? <strong key={i}>{p}</strong> : color ? highlighted(p) : p))
}
function Piece({ item }: { item: Part }) {
  if (item === recurring)
    return (
      <div className="mini-path">
        {['Lý thuyết', 'Ví dụ', 'Luyện tập', 'Tự luyện'].map((title, i) => (
          <span key={title}>
            {i > 0 && <ChevronRight />}
            {title}
          </span>
        ))}
      </div>
    )
  if (typeof item === 'string') return <p>{emphasis(item)}</p>
  switch (item.kind) {
    case 'sample':
    case 'note':
      return (
        <div className={'book-aside ' + item.kind}>
          <b>
            {item.kind === 'note' ? <Lightbulb /> : <Quote />}
            {item.label}
          </b>
          <p>{emphasis(item.text, item.kind === 'sample')}</p>
        </div>
      )
    case 'list':
      return (
        <ol
          className={
            'read-list' +
            (item.items.length === 4 && item.items[0].includes('(Task achievement)')
              ? ' marking-criteria'
              : '')
          }
        >
          {item.items.map((p, i) => (
            <li key={i}>
              <span className="criteria-badge">{['TA', 'CC', 'LR', 'GRA'][i]}</span>
              <span className="bullet-art">
                {[ChartNoAxesCombined, Target, PenLine, Clock3].map(
                  (Icon, j) => j === i && <Icon key={j} />,
                )}
              </span>
              <div>{emphasis(p)}</div>
            </li>
          ))}
        </ol>
      )
    case 'table':
      return (
        <div className="book-grid" tabIndex={0} role="region" aria-label={item.rows[0].join(', ')}>
          <table>
            <thead>
              <tr>
                {item.rows[0].map((p, i) => (
                  <th key={i} scope="col">
                    {emphasis(p)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {item.rows.slice(1).map((r, i) => (
                <tr key={i}>
                  {r.map((p, j) => (
                    <td key={j}>{emphasis(p, true)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
    case 'figure':
      return <Figure name={item.name} />
    case 'visual':
      return <Visual name={item.name} />
  }
}
export const Parts = memo(function Parts({ items }: { items: Part[] }) {
  return (
    <div className={'reading' + (items.includes(recurring) ? ' intro-goals' : '')}>
      {items.map((item, i) => (
        <Piece item={item} key={i} />
      ))}
    </div>
  )
})
