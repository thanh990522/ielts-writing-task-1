import { grammarText } from '../grammar/schema.ts'
import { guideFor } from './guides.ts'
import { sections } from './sections.ts'
export { sections } from './sections.ts'
import {
  read,
  drill,
  sample,
  type Block,
  acid,
  diet,
  dietTask,
  spending,
  recycling,
  map,
  migration,
  instruction,
  goods,
  medals,
} from './blocks.ts'
import { isBookQuestion, type CourseLesson, type Exercise } from '../course.ts'
function bookBlocks(l: CourseLesson): Block[] {
  if (l.essayGuides)
    return [
      read(0, l.essayGuides[0].title),
      drill(0, 'Kiểm tra nhanh', 1, 1),
      read(0, l.essayGuides[1].title),
    ]
  if (l.id === '9-2') {
    const [reading, practice] = sections[l.id]
    return [
      { ...reading, parts: [...reading.parts, sample(l.example, 'Bài viết hoàn chỉnh')] },
      { ...practice, parts: [...practice.parts, sample(l.example, 'Bài đọc')] },
    ]
  }
  return sections[l.id]
}

export function blocksFor(l: CourseLesson): Block[] {
  const blocks = bookBlocks(l).slice()
  for (const topic of l.topics) {
    const { title, chart, offset, tasks } = topic
    const explanation = read(
      0,
      title,
      sample(topic.steps.join('\n\n'), 'Cách làm'),
      sample(topic.tip, 'Lưu ý'),
    )
    const practice = drill(
      0,
      (tasks[0].report ? 'Viết bài · ' : 'Thực hành · ') + title,
      offset + 1,
      offset + tasks.length,
    )
    blocks.push({ ...explanation, chart }, { ...practice, chart })
  }
  const { start, workshop } = l
  const split = start + workshop.practice.length
  const end = split + workshop.homework.length
  blocks.push(
    { ...drill(0, 'Vận dụng · ' + workshop.title, start + 1, split), workshop: 'practice' },
    {
      ...drill(0, 'Homework · ' + workshop.title, split + 1, end),
      workshop: 'homework',
    },
  )
  if (l.grammar) {
    const { before, title } = l.grammar
    blocks.push({
      ...drill(0, 'Ngữ pháp · ' + title, end + 1, l.tasks.length),
      grammarBefore: before === 'practice' ? blocks.length - 2 : before,
    })
  }
  return blocks
}
export function searchText(lesson: CourseLesson) {
  return blocksFor(lesson)
    .map((b, index) => {
      const guide = guideFor(lesson, index)
      return [
        b.title,
        b.grammarBefore !== undefined && lesson.grammar ? grammarText(lesson.grammar) : '',
        ...(b.workshop === 'practice'
          ? [lesson.workshop.rule, lesson.workshop.tip, lesson.workshop.example]
          : []),
        guide?.title,
        guide?.rule,
        guide?.example,
        ...(guide?.points.flat() ?? []),
        ...b.parts.map((p) =>
          typeof p === 'string'
            ? p
            : 'text' in p
              ? p.text
              : p.kind === 'table'
                ? p.rows.flat().join(' ')
                : p.kind === 'list'
                  ? p.items.join(' ')
                  : '',
        ),
      ].join(' ')
    })
    .join(' ')
}
const intros = [acid, diet, spending, recycling, map]
export const sources: Record<string, string[]> = {
  '1-3': intros,
  '2-5': [migration, ...intros],
  '3-4': [
    'The charts below show the results of a questionnaire that asked visitors to the Parkway Hotel how they rated the hotel’s customer service. The same questionnaire was given to 100 guests in the years 2005 and 2010.',
    'The three pie charts below show the changes in annual spending by a particular UK school in 1981, 1991 and 2001. ' +
      instruction,
  ],
  '3-7': [
    migration,
    acid,
    dietTask,
    'The chart below shows average hours and minutes spent by UK males and females on different daily activities.',
    recycling,
    'The chart below shows the total number of minutes (in billions) of telephone calls in the UK, divided into three categories, from 1995–2002.',
    'The bar chart below shows the numbers of men and women attending various evening courses at an adult education centre in the year 2009. The pie chart gives information about the ages of these course participants.',
  ],
  '6-2': [acid, migration],
  '6-3': [
    'Internet Users as percentage of population',
    'The table below shows the results of surveys in 2000, 2005 and 2010 about one university. ' +
      instruction +
      ' Write at least 150 words.',
    'The chart below shows how frequently people in the USA ate in fast food restaurants between 2003 and 2013.',
  ],
  '9-3': [spending, dietTask],
  '9-4': [
    'The table below shows the proportion of different categories of families living in poverty in Australia in 1999.',
    goods,
    medals,
  ],
}
export function questionText(id: string, i: number, t: Exercise) {
  if (!isBookQuestion(id, i) || t.prompt.includes('___')) return t.prompt
  const original = sources[id]?.[i]
  if (original) return id === '3-4' ? t.prompt.split('\n').slice(1).join('\n') : original
  if (id === '4-1') return 'Động từ · ' + t.prompt.split('“')[1].split('”')[0]
  if (id === '7-1') return 'Tính từ · ' + t.prompt.split(' →')[0]
  if (id === '1-1') return 'Hình ' + (i + 1) + ' thuộc dạng biểu đồ nào?'
  if (id === '1-4' && i < 8) return t.prompt.split('\n').slice(1).join('\n')
  if (id === '1-4' && i < 12) return t.prompt.split('\n').at(-1)!
  if (id === '2-3')
    return [
      'Chủ ngữ · The graph below',
      'Động từ · shows',
      'Cái gì · the proportion of the population aged 65 and over',
      'Khi nào · between 1940 and 2040',
      'Ở đâu · in three different countries',
    ][i]
  if (id === '3-2' && i >= 2)
    return [
      'Có bao nhiêu câu trong đoạn khái quát này?',
      'Có những con số hay số liệu nào được đưa vào đoạn khái quát này không?',
      'Những cách diễn đạt nào được dùng để mở đầu đoạn khái quát?',
    ][i - 2]
  return t.prompt.replace(/^Bài (?:tập )?\d+[AB]? · /, '').replace(/^\d+\. /, '')
}
export function needsAnalysis(id: string, i: number) {
  if (!isBookQuestion(id, i)) return false
  return (id === '3-2' && i < 2) || id === '3-3' || id === '3-5'
}
export function optionsFor(id: string, i: number) {
  if (!isBookQuestion(id, i)) return []
  if (id === '1-1')
    return ['Pie chart', 'Bar chart', 'Diagram', 'Table', 'Line graph', 'Column graph']
  if (id === '1-4') return i < 8 ? ['A', 'B'] : i < 12 ? ['True', 'False'] : []
  if (id === '3-1') return ['Động', 'Tĩnh']
  if (id === '3-4' && i < 2) return ['A', 'B', 'A / B']
  return []
}
export const analysisNotes: Record<string, string[]> = {
  '3-3': [
    'The car is the most popular means of transport.\nThe numbers of UK commuters travelling by car and train increase gradually.\nThe number of bus users falls steadily.',
    'Visitor numbers at the Met in New York and the National Museum of China increased over the five-year period.\nThe figure for visitors to Edo-Tokyo museum saw a significant decrease.\nThe National Museum of China had the fewest visitors at the beginning of the period but attracted the most in 2005.',
    'The USA has won the highest number of Olympic medals.\nThe figures for gold, silver and bronze medals won by the other countries have been similar.',
  ],
  '3-4': [
    'Both options are used to describe features.\nIt is clear that overall customer satisfaction increased considerably from 2005 to 2010 [option b: the shares of good and excellent ratings rose]. While most hotel guests rated customer service as satisfactory or poor in 2005, a clear majority described the hotel’s service as good or excellent in 2010 [option a].',
    'Option a',
  ],
  '3-5': [
    'Households in all five countries spend most of their income on food, drink and housing.\nClothing and entertainment account for smaller shares of household income.',
  ],
  '3-2': [
    'Dữ liệu ít dao động nhưng nhìn chung tăng trong quãng thời gian đã cho. Dòng biểu đồ thể hiện dân số già ở Nhật Bản có sự thay đổi lớn nhất.',
    'Tổng chi tiêu cho năm nhóm hàng ở Anh cao hơn ở Pháp. Xe hơi có mức chi cao nhất tại cả hai nước. Người Anh chi ít tiền nhất cho nước hoa. Người Pháp chi ít tiền nhất cho máy ảnh.',
  ],
}

// Print exercises sometimes share a single chart across a whole set of questions.
// Render it once, then let learners bring it back without losing their place.
export function questionFigure(lesson: CourseLesson, block: Block, index: number) {
  if (block.grammarBefore !== undefined) return {}
  if (block.workshop) return { figure: lesson.tasks[index].plot }
  if (block.chart) return {}
  const shared = block.parts.find((p) => typeof p !== 'string' && p.kind === 'figure')
  if (shared && typeof shared !== 'string' && shared.kind === 'figure')
    return { reference: shared.name }
  const plot = lesson.tasks[index].plot
  if (plot) {
    if (
      (index + 1 > (block.range?.[0] ?? 1) && plot === lesson.tasks[index - 1].plot) ||
      (lesson.id === '3-2' && index >= 2)
    )
      return { reference: plot }
    return { figure: plot }
  }
  if (lesson.id === '7-4' || lesson.id === '6-1' || (lesson.id === '8-2' && index < 3))
    return { reference: lesson.plots?.[0] }
  return {}
}
