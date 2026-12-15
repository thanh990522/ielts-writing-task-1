import { useState } from 'react'

// The book uses an earlier IELTS grid. This is reference material, separate from the current AI rubric.
const criteria = [
  'Task Achievement',
  'Coherence and cohesion',
  'Lexical resource',
  'Grammatical range and accuracy',
]
const descriptors = {
  9: [
    ['fully satisfies all the requirements of the task', 'clearly presents a fully developed response'],
    ['uses cohesion in such a way that it attracts no attention', 'skilfully manages paragraphing'],
    [
      'uses a wide range of vocabulary with very natural and sophisticated control of lexical features; rare minor errors occur only as ‘slips’',
    ],
    [
      'uses a wide range of structures with full flexibility and accuracy; rare minor errors occur only as ‘slips’',
    ],
  ],
  8: [
    [
      'covers all requirements of the task sufficiently',
      'presents, highlights and illustrates key features/bullet points clearly and appropriately',
    ],
    [
      'sequences information and ideas logically',
      'manages all aspects of cohesion well',
      'uses paragraphing sufficiently and appropriately',
    ],
    [
      'uses a wide range of vocabulary fluently and flexibly to convey precise meanings',
      'skilfully uses uncommon lexical items but there may be occasional inaccuracies in word choice and collocation',
      'produces rare errors in spelling and/or word formation',
    ],
    [
      'uses a wide range of structures',
      'the majority of sentences are error-free',
      'makes only very occasional errors or inappropriacies',
    ],
  ],
  7: [
    [
      'covers the requirements of the task',
      '(Academic) presents a clear overview of main trends, differences or stages',
      '(General Training) presents a clear purpose, with the tone consistent and appropriate',
      'clearly presents and highlights key features/bullet points but could be more fully extended',
    ],
    [
      'logically organises information and ideas; there is clear progression throughout',
      'uses a range of cohesive devices appropriately although there may be some under-/over-use',
    ],
    [
      'uses a sufficient range of vocabulary to allow some flexibility and precision',
      'uses less common lexical items with some awareness of style and collocation',
      'may produce occasional errors in word choice, spelling and/or word formation',
    ],
    [
      'uses a variety of complex structures',
      'produces frequent error-free sentences',
      'has good control of grammar and punctuation but may make a few errors',
    ],
  ],
  6: [
    [
      'addresses the requirements of the task',
      '(Academic) presents an overview with information appropriately selected',
      '(General Training) presents a purpose that is generally clear; there may be inconsistencies in tone',
      'presents and adequately highlights key features/bullet points but details may be irrelevant, inappropriate or inaccurate',
    ],
    [
      'arranges information and ideas coherently and there is a clear overall progression',
      'uses cohesive devices effectively, but cohesion within and/or between sentences may be faulty or mechanical',
      'may not always use referencing clearly or appropriately',
    ],
    [
      'uses an adequate range of vocabulary for the task',
      'attempts to use less common vocabulary but with some inaccuracy',
      'makes some errors in spelling and/or word formation, but they do not impede communication',
    ],
    [
      'uses a mix of simple and complex sentence forms',
      'makes some errors in grammar and punctuation but they rarely reduce communication',
    ],
  ],
}

export function BandTable() {
  const [band, setBand] = useState<keyof typeof descriptors>(9)
  return (
    <div className="band-table">
      <div className="choices" role="group" aria-label="Chọn band">
        {([9, 8, 7, 6] as const).map((b) => (
          <button key={b} aria-pressed={band === b} onClick={() => setBand(b)}>
            Band {b}
          </button>
        ))}
      </div>
      <div lang="en" aria-live="polite">
        {descriptors[band].map((items, i) => (
          <div key={i}>
            <b>{criteria[i]}</b>
            <ul>
              {items.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}
