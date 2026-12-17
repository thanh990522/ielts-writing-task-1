import { countWords } from './wordCount.ts'
import type { Exercise } from './course.ts'

export function words(value: string) {
  return value
    .trim()
    .split(/\s+/)
    .filter((token) => /[\p{L}\d]/u.test(token))
}

function normal(value: string) {
  return value
    .toLowerCase()
    .replace(/[’']/g, "'")
    .replace(/(\d),(?=\d{3}\b)/g, '$1')
    .replace(/(\d)\s*(?:per cent|percent)\b/g, '$1%')
    .replace(/[-–—]/g, ' ')
    .replace(/(?<!\d)\.|\.(?!\d)/g, ' ')
    .replace(/[^\p{L}\d%'.]+/gu, ' ')
    .trim()
}

function figuresIn(value: string): string[] {
  return [...value.matchAll(/\d+(?:\.\d+)?%?/g)].map(
    ([s]) => String(parseFloat(s)) + (s.endsWith('%') ? '%' : ''),
  )
}

// Match a date range to an equivalent length of time without dropping other amounts.
function alignPeriod(range: string[], duration: string[]) {
  const years = range.map(Number).filter((n) => n >= 1800 && n <= 2200)
  if (years.length !== 2 || years[1] <= years[0]) return
  const length = String(years[1] - years[0])
  const i = duration.indexOf(length)
  if (i !== -1 && !duration.includes(String(years[0]))) duration.splice(i, 1, ...years.map(String))
}

const grammar: [RegExp, string][] = [
  [
    /\bthe\s+(?:proportion|number|amount|percentage)\s+of\s+(?:people|students|visitors|users|passengers|households)\s+(?:were|have|are)\b/i,
    'Động từ hòa hợp với danh từ chính. The number of people đi với was, has hoặc is.',
  ],
  [
    /\b(?:rose|fell|increased|decreased|dropped)\s+of\s+\d/i,
    'Dùng by cho lượng thay đổi và to cho mức cuối. Of thường đứng sau danh từ, ví dụ a rise of 5%.',
  ],
  [
    /\b(?:as opposed to|compared (?:to|with))\s+\d+%?\s+(?:said|were|did)\b/i,
    'Dùng một cụm danh từ sau as opposed to hoặc compared to. Có thể thêm who trước động từ.',
  ],
  [
    /\b(?:whereas|while)\s+\d+%?\s+who\s+said\b/i,
    'Sau whereas hoặc while cần một mệnh đề đầy đủ. Kiểm tra xem có cần bỏ who không.',
  ],
  [
    /\b(?:is|are) (?:expected|predicted|projected) to (?:rose|grew|fell|increased|decreased)\b/i,
    'Dùng động từ nguyên thể sau is predicted to, chẳng hạn is predicted to rise.',
  ],
  [
    /\b(?:the )?(?:graph|chart|table)\s+(?:showed|shows|illustrates)\s+about\b/i,
    'Dùng shows + đối tượng hoặc gives information about + đối tượng.',
  ],
  [/\bbetween\s+[\d,%]+\s+to\b/i, 'Dùng “between … and …” hoặc “from … to …” khi nêu khoảng.'],
  [/\bfrom\s+[\d,%]+\s+and\b/i, 'Sau “from” dùng “to” để chỉ giá trị cuối.'],
  [
    /\b(?:was|were|is|are|has|have|had)\s+(rose|fell|grew|stood|went)\b/i,
    'Kiểm tra dạng động từ. Viết “rose” ở quá khứ đơn hoặc “had risen” ở quá khứ hoàn thành.',
  ],
  [
    /\b(?:the )?(?:graph|chart|diagram|table|map)\s+(?:show|illustrate|compare|give|describe)\b/i,
    'Chủ ngữ số ít cần động từ có -s, ví dụ “the chart shows”.',
  ],
  [
    /(?<!of )\b(?:graphs|charts|maps|figures|bottles|students|guests|passengers)\s+(?:was|is|shows|illustrates|has)\b/i,
    'Danh từ số nhiều cần động từ số nhiều, ví dụ “the bottles are” hoặc “the charts show”.',
  ],
  [
    /\b(?:the )?(?:number|percentage|proportion|share|figure|(?<!of )plastic)\s+(?:were|are|have)\b/i,
    'Kiểm tra hòa hợp chủ ngữ và động từ. “The number” và “the proportion” dùng động từ số ít.',
  ],
  [
    /\b(?:rise|rose|grow|grew|fall|fell|drop(?:ped)?|increase[ds]?|decrease[ds]?) (?:sharp|slight|dramatic|rapid|steady|significant)\b/i,
    'Dùng trạng từ bổ nghĩa cho động từ, ví dụ “rose sharply” hoặc “fell slightly”.',
  ],
  [
    /\b(?:a|an)\s+(?:sharply|slightly|dramatically|rapidly|steadily|significantly)\s+\w+/i,
    'Trước danh từ chỉ mức thay đổi, dùng tính từ, ví dụ “a sharp rise”.',
  ],
  [
    /\b(?:rised|risen up|falled|growed)\b/i,
    'Kiểm tra động từ bất quy tắc ở quá khứ đơn. Rise → rose, fall → fell, grow → grew.',
  ],
  [
    /\b\d+\s+(?:millions|thousands|billions)\b/i,
    'Sau một con số cụ thể, viết million, thousand hoặc billion ở dạng số ít.',
  ],
  [
    /\b(?:amount of|much) (?:students|people|passengers|visitors|guests|households)\b/i,
    'Với danh từ đếm được số nhiều, dùng “number of” hoặc “many”.',
  ],
  [
    /\b(?:more higher|more lower|more bigger|more larger|more smaller|more better)\b/i,
    'Bỏ “more” trước tính từ đã ở dạng so sánh hơn có đuôi -er.',
  ],
  [/\b(?:accounted|accounts|account)\s+(?:\d|a |the )/i, 'Dùng “account for” trước tỷ trọng.'],
  [
    /\b(?:i think|in my opinion|i believe|we should)\b/i,
    'Báo cáo Task 1 cần bám vào dữ liệu. Hãy thay quan điểm cá nhân bằng một nhận xét từ hình.',
  ],
  [
    /\b(?:rose|fell|grew|climbed|increased|decreased)\s+from\s+\d+%?\s+by\s+\d+%?/i,
    'Nếu giá trị thứ hai là điểm cuối, hãy dùng to. By chỉ độ thay đổi.',
  ],
]

const upward = /\b(rose|grew|climbed|increased|went up)\b/
const downward = /\b(fell|dropped|declined|decreased|went down)\b/

function contains(text: string, alternatives: string) {
  return alternatives
    .split('|')
    .some((word) => (' ' + text + ' ').includes(' ' + normal(word) + ' '))
}

// Keep empty positions so that skipping the second blank cannot shift the third answer.
export function blankValues(task: Exercise, value: string) {
  const count = task.short ? task.prompt.split('___').length - 1 : 0
  if (!count) return []
  const parts =
    count === 1 ? [value] : value.includes('/') ? value.split('/') : value.split(/;|\n|,(?!\d)/)
  const result = Array.from({ length: count }, (_, i) => parts[i] ?? '')
  if (parts.length > count) result[count - 1] = parts.slice(count - 1).join('/')
  return result
}

export function inspectBlanks(task: Exercise, value: string) {
  const given = blankValues(task, value)
  const expected = task.answer.split(' / ')
  const compare = (s: string) => normal(s).replace(/\d+\.\d+/g, (x) => String(Number(x)))
  return given.map((entry, i) => {
    const allowed = [
      expected[i],
      ...(task.alternatives ?? []).map((s) => s.split(' / ')[i]),
    ].filter(Boolean)
    const correct = allowed.some((s) => compare(s) === compare(entry))
    return { entry: entry.trim(), answer: expected[i], correct }
  })
}

export function review(task: Exercise, input: string) {
  const raw = input.trim()
  const text = normal(raw)
  const sample = normal(task.answer)
  const same = sample === text || (task.alternatives?.some((a) => normal(a) === text) ?? false)
  const issues: string[] = []
  if (task.grammar === 'edit') {
    // Punctuation, capitalization and clause order are targets of the editing exercises.
    const clean = (s: string) =>
      s
        .trim()
        .normalize('NFC')
        .replace(/[’‘]/g, "'")
        .replace(/\s+/g, ' ')
        .replace(/\s+([,.!?])/g, '$1')
    const given = clean(raw)
    const answers = [task.answer, ...(task.alternatives ?? [])].map(clean)
    if (answers.includes(given)) return { same: true, issues, missing: [] }
    if (answers.some((s) => s.toLowerCase() === given.toLowerCase()))
      issues.push('Kiểm tra chữ hoa đầu câu và tên riêng.')
    else if (same) issues.push('Kiểm tra dấu câu và cách ngắt mệnh đề trong câu viết lại.')
    else {
      const tokens = given.split(' ')
      const expected = answers[0].split(' ')
      const pos = expected.findIndex((word, i) => word !== tokens[i])
      const hint =
        pos > 0
          ? 'sau “' + tokens.slice(Math.max(pos - 3, 0), pos).join(' ') + '”'
          : pos === 0
            ? 'ở đầu câu'
            : 'ở cuối câu'
      issues.push(
        'Kiểm tra cách viết ' + hint + '. So sánh với cấu trúc và phần giải thích bên dưới.',
      )
    }
    return { same: false, issues, missing: [] }
  }
  if (task.short) {
    const slots = inspectBlanks(task, raw)
    if (slots.length) {
      slots.forEach(({ entry, answer, correct }, i) => {
        if (!correct)
          issues.push(
            'Ô ' +
              (i + 1) +
              (entry ? ' · Bạn viết “' + entry + '”' : ' còn trống') +
              '. Mẫu dùng “' +
              answer +
              '”.',
          )
      })
      return { same: issues.length === 0, issues, missing: [] }
    }
    const split = (s: string) =>
      s
        .split(/\s*[/;\n]\s*|,\s*(?!\d)/)
        .map(normal)
        .filter(Boolean)
    const expected = split(task.answer),
      provided = split(raw)
    if (
      same ||
      (task.unordered && [...expected].sort().join('|') === [...provided].sort().join('|'))
    )
      return { same: true, issues, missing: [] }
    if (task.answer.length > 65 && /[ươăđ]|ế/.test(task.answer)) {
      const missing = (
        task.answer.includes('Whereas') ? ['mệnh đề', 'danh từ'] : ['er', 'est', 'more', 'most']
      ).filter((s) => !text.includes(s))
      return { same: false, issues, missing }
    }
    if (task.unordered) {
      const extra = provided.filter((w) => !expected.includes(w))
      if (extra.length) issues.push('Xem lại nhóm từ “' + extra.join(', ') + '”.')
      if (provided.length !== expected.length)
        issues.push('Nhóm này có ' + expected.length + ' từ.')
      return { same: false, issues, missing: expected.filter((w) => !provided.includes(w)) }
    }
    if (expected.length > 1 && expected.join('|') === provided.join('|'))
      return { same: true, issues, missing: [] }
    if (expected.length > 1) {
      if (provided.length !== expected.length)
        issues.push('Cần nhập ' + expected.length + ' phần theo thứ tự, ngăn bằng dấu /.')
      expected.forEach((target, i) => {
        if (provided[i] !== target)
          issues.push(
            'Ô ' +
              (i + 1) +
              (provided[i] ? ' · Bạn viết “' + provided[i] + '”' : ' còn trống') +
              '. Mẫu dùng “' +
              target +
              '”.',
          )
      })
    } else
      issues.push(
        '“' +
          raw +
          '” khác đáp án “' +
          task.answer +
          '”. ' +
          (text.replace(/^an? /, '') === sample.replace(/^an? /, '')
            ? 'Kiểm tra mạo từ trước danh từ.'
            : 'Đối chiếu cách dùng trong phần giải thích.'),
      )
    return { same: false, issues, missing: [] }
  }
  if (raw === task.answer.trim()) return { same: true, issues, missing: [] }
  const missing = task.concepts
    .filter((concept) => !contains(text, concept))
    .map((c) => c.split('|')[0])
  if (/^[a-z]/.test(raw)) issues.push('Viết hoa chữ cái đầu câu.')
  if (!/[.!?]$/.test(raw)) issues.push('Thêm dấu chấm ở cuối câu.')
  if (same) return { issues, same, missing: [] }

  if (task.essay) {
    const checks: [RegExp, string][] = [
      [
        /\balthough\b[^.!?]*,\s*but\b/i,
        'Chỉ cần một liên từ. Nếu giữ although ở đầu, hãy bỏ but ở mệnh đề chính.',
      ],
      [/\bdespite of\b/i, 'Dùng despite hoặc in spite of trước cụm danh từ.'],
      [
        /\b(?:this trend|this change|this policy) (?:have|are)\b/i,
        'Chủ ngữ số ít cần has hoặc is.',
      ],
      [
        /\b(?:informations|equipments|advices|a research|a recent research)\b/i,
        'Kiểm tra danh từ không đếm được. Có thể dùng information, equipment, advice hoặc a study.',
      ],
      [/\bmany student\b/i, 'Sau many dùng danh từ số nhiều, chẳng hạn many students.'],
      [/\boutweighs? than\b/i, 'Outweigh đi trực tiếp với tân ngữ. Hãy bỏ than.'],
      [
        /\b(?:can’t|can't|don’t|don't|won’t|won't)\b/i,
        'Trong bài luận học thuật, ưu tiên dạng đầy đủ như cannot hoặc do not.',
      ],
      [
        /,\s*however,\s*(?:they|he|she|we|it|the|buses)\b/i,
        'Nếu hai vế là câu độc lập, hãy tách câu trước However.',
      ],
    ]
    for (const [pattern, fix] of checks) if (pattern.test(raw)) issues.push(fix)
    if (words(raw).length < 3) issues.push('Hãy viết một câu tiếng Anh đầy đủ.')
    if (task.report) {
      const count = countWords(raw)
      if (count < 250)
        issues.push('Bài còn thiếu ' + (250 - count) + ' từ để đạt tối thiểu 250 từ.')
      if (raw.split(/\n+/).filter((s) => s.trim()).length < 3)
        issues.push('Tách rõ mở bài, các đoạn lập luận và kết luận.')
    }
    return { same, issues, missing }
  }
  for (const [pattern, fix] of grammar) {
    const hit = raw.match(pattern)
    if (hit) issues.push('“' + hit[0] + '” — ' + fix)
  }
  if (words(raw).length < 4 || !/[a-z]{2}/i.test(raw))
    issues.push('Hãy viết một câu tiếng Anh đầy đủ với chủ ngữ và động từ.')
  if (task.report) {
    const count = countWords(raw)
    if (count < 150) issues.push('Bài còn thiếu ' + (150 - count) + ' từ để đạt tối thiểu 150 từ.')
    if (!/\b(overall|generally|in general|on the whole|it is clear|it is evident)\b/.test(text)) {
      issues.push('Kiểm tra xem bài đã có phần tổng quan chưa. Có thể mở đoạn với “Overall, …”.')
    }
    const figures = figuresIn(text)
    if (sample.includes('million') && !/\bmillions?\b/.test(text))
      issues.push('Kiểm tra đơn vị triệu (million) trong biểu đồ.')
    if (sample.includes('million') && figures.filter((n) => !/^20\d\d$/.test(n)).length < 2)
      issues.push('Thêm ít nhất một cặp số liệu cụ thể để làm rõ phép so sánh giữa các nhóm.')
    if (sample.includes('%') && !/%|quarter|third|fifth|half/.test(text))
      issues.push('Dẫn tỷ lệ cụ thể từ biểu đồ để minh họa cho các nhận xét.')
    if (sample.includes('riverside') && !/north|south|east|west|opposite|along|next to/.test(text))
      issues.push(
        'Dùng vị trí tương đối hoặc phương hướng để người đọc xác định được nơi thay đổi trên bản đồ.',
      )
    if (raw.split(/\n\s*/).length < 3)
      issues.push('Thử tách phần giới thiệu, tổng quan và chi tiết thành các đoạn riêng.')
  } else if (task.paragraph) {
    if (words(task.answer).length > 65 && words(raw).length < 24)
      issues.push('Phát triển thêm ít nhất một phép so sánh giữa các nhóm trong hình.')
    if (/\d/.test(sample) && !/\d/.test(text) && words(task.answer).length > 65)
      issues.push(
        'Kiểm tra xem bạn đã dùng số liệu cụ thể để minh họa và so sánh các nhóm trong thân bài chưa.',
      )
  } else {
    const expected = figuresIn(sample)
    const provided = figuresIn(text)
    if (/\byears?\b/.test(sample)) alignPeriod(provided, expected)
    if (/\byears?\b/.test(text)) alignPeriod(expected, provided)
    const absent = expected.filter((n) => !provided.includes(n))
    if (absent.length)
      issues.push(
        'Kiểm tra lại số liệu và đơn vị so với mẫu. Cần đối chiếu ' + absent.join(', ') + '.',
      )
    if (expected.length && !absent.length && provided.some((n) => !expected.includes(n))) {
      issues.push(
        'Có số liệu ngoài câu mẫu. Kiểm tra các giá trị ' +
          provided.filter((n) => !expected.includes(n)).join(', ') +
          ' với hình và yêu cầu.',
      )
    }
    if (
      expected.length > 1 &&
      !absent.length &&
      (sample.includes('respectively') || sample.includes('from ')) &&
      expected.join() !== provided.join()
    ) {
      issues.push(
        'Đối chiếu thứ tự các mốc và nhóm đối tượng. Thứ tự trong mẫu là ' +
          expected.join(' → ') +
          '.',
      )
    }
    if (
      (upward.test(sample) && !downward.test(sample) && downward.test(text)) ||
      (downward.test(sample) && !upward.test(sample) && upward.test(text))
    ) {
      issues.push('Kiểm tra chiều biến động của từng nhóm. Rose là tăng, fell là giảm.')
    }
    if (
      /\b(rose|fell|grew|was|were|recorded|attracted|had)\b/.test(sample) &&
      /\b(rise|fall|grow|climb|decrease|increase|is|are|have|attract|record)\b/.test(text) &&
      !/\b(?:a|an|the) (?:[a-z]+ ){0,2}(?:rise|fall|increase|decrease|decline)\b/.test(text)
    ) {
      issues.push(
        'Số liệu thuộc quá khứ. Kiểm tra thì của động từ mô tả, ví dụ “rose” thay cho “rise”.',
      )
    }
    const requiredPattern = sample.match(/\bfrom (\d+%?)( million)? to (\d+%?)/)
    if (requiredPattern && !/\bfrom\b.+\bto\b|\bbetween\b.+\band\b|\d+ years?\b/.test(text)) {
      issues.push(
        'Đề yêu cầu hai mốc. Dùng “from ' +
          requiredPattern[1] +
          (requiredPattern[2] ?? '') +
          ' to ' +
          requiredPattern[3] +
          (requiredPattern[2] ?? '') +
          '”.',
      )
    }
    if (sample.includes('twice as many') && !/twice as many\b.+\bas\b/.test(text)) {
      issues.push('Thêm nhóm thứ hai sau as trong “twice as many … as …”.')
    }
    if (
      (sample.includes('the farmland was replaced') &&
        /(?:houses|housing|homes|area) (?:was|were) replaced by/.test(text)) ||
      (sample.includes('a car park replaced') &&
        /market replaced (?:the |a )?(?:car park|parking)/.test(text))
    ) {
      issues.push(
        'Hai địa điểm đang bị đảo vị trí. Viết “địa điểm cũ + was replaced by + địa điểm mới” hoặc “địa điểm mới + replaced + địa điểm cũ”.',
      )
    }
    if (
      sample.includes('percentage points') &&
      /%/.test(text) &&
      !text.includes('percentage points')
    )
      issues.push('Mức chênh giữa hai tỷ lệ được tính bằng điểm phần trăm (percentage points).')
    if (sample.includes('accounted for') && text.includes('accounted of'))
      issues.push('Sau accounted dùng for.')
    if (
      sample.includes('washed') &&
      sample.includes('shredded') &&
      text.startsWith('after being shredded')
    )
      issues.push('Kiểm tra thứ tự công đoạn. Chai được rửa trước khi cắt nhỏ.')
  }
  return { same, issues, missing }
}

// Align the learner's words to the sample. Unmatched words can be valid paraphrases.
export function differences(input: string, answer: string) {
  const a = words(input).slice(0, 600).map(normal)
  const b = words(answer).map(normal)
  const lengths = Array.from({ length: a.length + 1 }, () => new Uint16Array(b.length + 1))
  for (let i = a.length - 1; i >= 0; i--) {
    for (let j = b.length - 1; j >= 0; j--) {
      lengths[i][j] =
        a[i] === b[j] ? 1 + lengths[i + 1][j + 1] : Math.max(lengths[i + 1][j], lengths[i][j + 1])
    }
  }
  const inputMatches = new Set<number>()
  const answerMatches = new Set<number>()
  let i = 0,
    j = 0
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      inputMatches.add(i++)
      answerMatches.add(j++)
    } else if (lengths[i + 1][j] >= lengths[i][j + 1]) i++
    else j++
  }
  return { inputMatches, answerMatches }
}
