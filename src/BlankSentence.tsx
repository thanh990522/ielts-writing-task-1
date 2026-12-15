import { Fragment } from 'react'
import { Check, AlertCircle } from 'lucide-react'
import type { Exercise } from './course'
import { blankValues, inspectBlanks } from './review'

export function BlankSentence({
  task,
  value,
  submitted,
  change,
  id,
}: {
  id: string
  task: Exercise
  value: string
  submitted: boolean
  change: (value: string) => void
}) {
  const chunks = task.prompt.split('___')
  const parts = blankValues(task, value)
  const result = submitted ? inspectBlanks(task, value) : []
  function setAnswer(i: number, word: string) {
    parts[i] = word
    change(parts.join('/'))
  }
  return (
    <div id={id} className="blank-sentence" lang="en" role="group" aria-label="Điền từ vào câu">
      {chunks.map((chunk, i) => {
        const checked = result[i]
        const state = checked ? (checked.correct ? 'Đúng' : 'Cần xem lại') : ''
        return (
          <Fragment key={i}>
            {chunk}
            {i < parts.length && (
              <span
                className={
                  'inline-blank ' + (checked ? (checked.correct ? 'matches' : 'check-again') : '')
                }
              >
                <input
                  name={id + '-blank-' + i}
                  type="text"
                  maxLength={180}
                  aria-label={'Ô ' + (i + 1) + (state ? ' · ' + state : '')}
                  aria-invalid={checked ? !checked.correct : undefined}
                  value={parts[i]}
                  placeholder={'(' + (i + 1) + ')'}
                  spellCheck={false}
                  autoComplete="off"
                  autoCapitalize="off"
                  style={{ width: Math.min(32, Math.max(9, parts[i].length + 5)) + 'ch' }}
                  onChange={(e) => setAnswer(i, e.target.value.replaceAll('/', ''))}
                  onPaste={(e) => {
                    const text = e.clipboardData.getData('text')
                    if (
                      parts.length > 1 &&
                      text.includes('/') &&
                      text.split('/').length === parts.length
                    ) {
                      e.preventDefault()
                      change(
                        text
                          .split('/')
                          .map((w) => w.trim().slice(0, 180))
                          .join('/'),
                      )
                    }
                  }}
                  onKeyDown={(e) => {
                    if (e.nativeEvent.isComposing) return
                    if (e.key === 'Enter' || e.key === '/') {
                      e.preventDefault()
                      if (i + 1 < parts.length)
                        e.currentTarget
                          .closest('.practice')
                          ?.querySelectorAll<HTMLInputElement>('.inline-blank input')
                          [i + 1]?.focus()
                      else
                        e.currentTarget
                          .closest('.practice')
                          ?.querySelector<HTMLButtonElement>('.action-row button.primary')
                          ?.focus()
                    }
                  }}
                />
                {checked && (checked.correct ? <Check size={15} /> : <AlertCircle size={15} />)}
              </span>
            )}
          </Fragment>
        )
      })}
    </div>
  )
}
