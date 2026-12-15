export const units = [
  {
    name: 'Cách viết đoạn mở bài',
    en: 'Introduction',
    pages: [12, 35],
    chapters: [1, 2],
    start: '1-1',
  },
  { name: 'Cách viết đoạn khái quát', en: 'Overview', pages: [36, 59], chapters: [3], start: '3-1' },
  {
    name: 'Thân bài cho biểu đồ động',
    en: 'Dynamic charts',
    pages: [60, 84],
    chapters: [4, 5, 6],
    start: '4-1',
  },
  {
    name: 'Thân bài cho biểu đồ tĩnh',
    en: 'Static charts',
    pages: [85, 104],
    chapters: [7, 8, 9],
    start: '7-1',
  },
]
export function bookUnit(chapterIndex: number) {
  return units.findIndex((u) => u.chapters.includes(chapterIndex + 1))
}
export const sample = (text: string, label = 'Ví dụ') => ({ kind: 'sample' as const, text, label })
export const note = (text: string, label = 'Lưu ý') => ({ kind: 'note' as const, text, label })
export const list = (...items: string[]) => ({ kind: 'list' as const, items })
export const table = (...rows: string[]) => ({
  kind: 'table' as const,
  rows: rows.map((r) => r.split('|')),
})
export const figure = (name: string) => ({ kind: 'figure' as const, name })
export const visual = (name: 'types' | 'outline' | 'fraction' | 'time' | 'trends' | 'bands') => ({
  kind: 'visual' as const,
  name,
})
export type Part =
  | string
  | ReturnType<typeof sample | typeof note | typeof list | typeof table | typeof figure | typeof visual>
export type Block = { page: number; title: string; parts: Part[]; range?: [number, number] }
export type Flow = Record<string, Block[]>
export const read = (page: number, title: string, ...parts: Part[]): Block => ({ page, title, parts })
// Ranges use the one-based question numbers in each lesson. Progress keys stay stable across revisions.
export const drill = (
  page: number,
  title: string,
  first: number,
  last: number,
  ...parts: Part[]
): Block => ({ page, title, range: [first, last], parts })
export const instruction =
  'Summarise the information by selecting and reporting the main features, and make comparisons where relevant.'
export const elderly =
  'The graph below shows the proportion of the population aged 65 and over between 1940 and 2040 in three different countries.'
export const goods =
  'The chart below shows the expenditure of two countries on consumer goods in 2010. (pounds sterling)'
export const car = 'The graph below gives information about car ownership in Britain from 1971 to 2007.'
export const migration = 'International migration in the UK.'
export const diet =
  'The table below gives information on the proportion of carbohydrates, protein and fat in three different diets.'
export const dietTask =
  diet +
  ' Write a report for a university lecturer describing the information shown below. Make comparisons where relevant.'
export const acid =
  'The graph below shows UK acid rain emissions, measured in millions of tones, from four different sectors between 1990 and 2007.'
export const spending =
  'The table below gives information on consumer spending on different items in five different countries in 2002.'
export const recycling = 'The chart below shows the process of waste paper recycling.'
export const map =
  'Chorleywood is a village near London whose population has increased steadily since the middle of the 19th century. The map below shows the development of the village.'
export const medals =
  'The chart below shows the total number of Olympic medals won by twelve different countries.'
export const recurring =
  'Mỗi mục đều được giải thích chi tiết, kèm ví dụ (Examples) rõ ràng. Bài luyện tập (Exercises) sẽ được bố trí xen kẽ bài học hoặc theo một mục riêng, để bạn hiểu sâu và nhanh chóng nắm bắt kiến thức. Cuối bài học là bài tập về nhà (Homework) để bạn có thể tự luyện tập.'
