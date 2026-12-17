import { CornerDownRight, SquareFunction } from 'lucide-react'
import type { Grammar } from './schema'
import './grammar.css'

export function GrammarPanel({ grammar: g }: { grammar: Grammar }) {
  return (
    <section className="grammar-guide quick-rule reading" aria-label="Ngữ pháp áp dụng">
      <div className="rule-card">
        <div>
          <SquareFunction />
          {g.advanced ? 'Cấu trúc nâng cao' : 'Ghi nhớ'}
        </div>
        <strong>
          {g.formula
            .split(/( \+ | ↔ | → )/)
            .map((part, i) => (i % 2 ? <i key={i}>{part}</i> : part))}
        </strong>
      </div>
      <div className="worked-sentence">
        <p lang="en">
          {g.example.split(/(\[[^\]]+\]|\{[^}]+\})/).map((s, i) =>
            i % 2 ? (
              <mark className={s[0] === '[' ? 'grammar-first' : 'grammar-second'} key={i}>
                {s.slice(1, -1)}
              </mark>
            ) : (
              s
            ),
          )}
        </p>
        <p>{g.reason}</p>
      </div>
      <div className="apply-rule">
        <CornerDownRight />
        <span>
          <b>Khi làm bài</b>
          {g.apply}
        </span>
      </div>
    </section>
  )
}
