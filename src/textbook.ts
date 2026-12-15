import type { Chapter, Exercise, Lesson } from './course.ts'
import { samples } from './samples.ts'

export function blank(
  prompt: string,
  answer: string,
  why: string,
  alternatives: string[] = [],
): Exercise {
  return { prompt, answer, why, alternatives, short: true, concepts: [] }
}

export function write(
  prompt: string,
  answer: string,
  why: string,
  concepts: string[] = [],
  plot?: string,
): Exercise {
  return { prompt, answer, why, concepts, plot }
}

export function unit(
  title: string,
  pages: number[],
  key: number | undefined,
  plots: string[],
  steps: string[],
  example: string,
  tip: string,
  tasks: Exercise[],
): Lesson {
  return { title, pages, key, plots, steps, example, tip, tasks }
}

function fill(lines: string[][], why: string) {
  return lines.map(([prompt, answer, reason]) => blank(prompt, answer, reason || why))
}

const changes = [
  ['rose', 'a rise'],
  ['fell', 'a fall'],
  ['levelled off', 'a levelling-off'],
  ['declined', 'a decline'],
  ['soared', 'a sharp rise'],
  ['plummeted', 'a steep fall'],
  ['increased', 'an increase'],
  ['dropped', 'a drop'],
  ['fluctuated', 'a fluctuation'],
  ['plunged', 'a plunge'],
  ['decreased', 'a decrease'],
  ['dipped', 'a dip'],
  ['recovered', 'a recovery'],
  ['jumped', 'a jump'],
  ['surged', 'a surge'],
  ['grew', 'growth'],
]
const adjectives = [
  'dramatic',
  'steady',
  'considerable',
  'negligible',
  'remarkable',
  'gradual',
  'continual',
  'significant',
]
const trends = [
  [
    'Car sales dropped dramatically between 1960 and 2010.',
    'There was a dramatic drop in car sales between 1960 and 2010.',
  ],
  [
    'Car sales rose sharply from 15,000 in 1960 to 105,000 in 1970.',
    'There was a sharp rise in car sales from 15,000 to 105,000 between 1960 and 1970.',
  ],
  [
    'Car sales fell gradually over the 50-year period.',
    'There was a gradual decline in car sales over the 50-year period.',
  ],
  [
    'The number of Internet users fluctuated widely between 1960 and 2010.',
    'There were large fluctuations in the number of Internet users between 1960 and 2010.',
  ],
  [
    'The number of Internet users increased slightly from 1960 to 2010.',
    'There was a slight increase in the number of Internet users from 1960 to 2010.',
  ],
  [
    'The number of Internet users varied considerably between 1960 and 2010.',
    'There was considerable variation in the number of Internet users over this period.',
  ],
  [
    'The number of polio cases fell in stages from 1960 to 2010.',
    'There was a stepwise decline in the number of polio cases from 1960 to 2010.',
  ],
  [
    'The number of polio cases remained stable at 55,000 throughout the period.',
    'There was no change in the number of polio cases, which stood at 55,000.',
  ],
  [
    'The number of polio cases fluctuated slightly between 1960 and 2010.',
    'There were slight fluctuations in the number of polio cases over this period.',
  ],
  [
    'Radio audiences fell briefly to 35,000 in 1990 before recovering to 55,000 in 2000.',
    'There was a brief dip in the radio audience in 1990, followed by a recovery in 2000.',
  ],
]
const sports = [
  [
    'The monthly expenditure on children’s sports saw a rise ___ 20 pounds ___ a little over 30 pounds ___ 2008 ___ 2014.',
    'from / to / between / and',
    'From … to … kẹp hai giá trị. Between … and … kẹp hai năm.',
  ],
  [
    'Figures for participation in athletics started ___ around 1 million children ___ 2008.',
    'at / in',
    'Start at + mức khởi điểm. In + năm.',
  ],
  [
    'This remained constant until 2010. However, ___ 2010 ___ 2012 the proportion ___ children taking part in Athletics rose ___ 5 million with a slight dip ___ the end of the period.',
    'between / and / of / to / by',
    'Between … and … chỉ khoảng, proportion of chỉ nhóm, rose to nêu mức đạt được, by the end chỉ hạn cuối.',
  ],
  [
    'The number ___ children taking part in swimming began ___ a little less than 2.5 million ___ 2008 and saw a steady increase ending ___ around 4 million.',
    'of / at / in / at',
    'Number of + danh từ. Begin và end đi với at khi theo sau là con số.',
  ],
  [
    'The figure for youngsters participating in football stood ___ just over 7.5 million ___ 2008.',
    'at / in',
    'Stood at chỉ mức ghi nhận trong một năm.',
  ],
  [
    '___ 2010 ___ 2014 it increased ___ approximately 1 million. All three sports showed increases ___ the whole period.',
    'from / to / by / during',
    'From … to … nêu khoảng thời gian, by chỉ mức tăng và during đi với cả giai đoạn.',
  ],
]

const prepositions = [
  [
    '___ 1990 ___ 2000, there was a drop ___ 15%.',
    'from / to / to',
    'Hai năm tạo thành một khoảng. To 15% cho biết giá trị cuối.',
  ],
  ['GM car sales peaked ___ 2,000 in 1999.', 'at', 'Peak at + mức đỉnh.'],
  [
    'The chart shows a decline ___ 35% ___ the bird population.',
    'of / in',
    'A decline of + độ giảm, in + đối tượng.',
  ],
  [
    'There has been a significant increase ___ the number of people aged over eighty.',
    'in',
    'An increase in + đại lượng.',
  ],
  [
    'There have been dramatic cuts ___ the level of spending on the elderly, reaching a low ___ 11%.',
    'in / of',
    'Cuts in + khoản chi. A low of + con số.',
  ],
  [
    'Profits rose ___ a low of 4.5 million to a high of 8 million in 2008.',
    'from',
    'From giới thiệu mức đầu trong cặp from … to …',
  ],
  [
    'Canada and Australia’s wheat exports fluctuated ___ 5 million and 6 million respectively.',
    'between',
    'Fluctuate between A and B chỉ hai giới hạn.',
  ],
  [
    'There were significant improvements ___ healthcare ___ 1980.',
    'in / in',
    'Cả lĩnh vực được cải thiện và năm đều dùng in.',
  ],
  [
    'The statistics show a reduction ___ 20% ___ energy costs as a result ___ the measures.',
    'of / in / of',
    'A reduction of + mức giảm, in + đại lượng. As a result of là cụm cố định.',
  ],
  ['Profits fell ___ 10% from 2,000 to 1,800 in the 1970s.', 'by', '200 trên 2.000 là mức giảm 10%.'],
  [
    'The radio station experienced a fall ___ 36,000 listeners to a total audience ___ 2.1 million.',
    'of / of',
    'A fall of và a total audience of đều đứng trước số liệu.',
  ],
  [
    'The number of students fell ___ a low of 1,500 in the second half of the year.',
    'to',
    'Fall to + mức đạt được sau khi giảm.',
  ],
  [
    'Cases of AIDS shot ___ from 2,400 in 1996 to 4,000 in 2004.',
    'up',
    'Shot up là quá khứ của shoot up, tăng vọt.',
  ],
  ['Demand reached a peak ___ 45,000 in early March.', 'of', 'A peak of + con số.'],
  [
    'The number of cars sold remained unchanged in 1999 ___ three million.',
    'at',
    'At nêu giá trị ổn định.',
  ],
  [
    'Students do between three ___ four hours homework a night.',
    'and',
    'Between luôn đi cùng and trong cấu trúc này.',
  ],
  [
    'The number of accidents ___ 1999 was slightly higher than that of 2000.',
    'in',
    'Dùng in trước năm.',
  ],
  [
    'The figure rose steadily ___ the four years between 1997 and 2001.',
    'in',
    'In chỉ thời gian diễn ra sự thay đổi. Over cũng diễn tả cả giai đoạn.',
  ],
  [
    'The price of oil rose dramatically at first but then leveled out ___ $70 a barrel.',
    'at',
    'Level out at + giá trị ổn định.',
  ],
  [
    'There was an increase ___ 50,000 between 1990 and 1992.',
    'of',
    'An increase of + mức tăng. An increase in + đại lượng thay đổi.',
  ],
]

const dynamicWriting = [
  [
    'UK acid rain emissions, measured in millions of tonnes, from four different sectors between 1990 and 2007.',
    'acid',
    'Đi từ cơ cấu phát thải năm 1990 đến biến động của từng ngành. Ngành điện, khí và nước có mức giảm lớn nhất.',
    'electricity|power,transport,domestic',
  ],
  [
    'International migration in the UK',
    'migration',
    'So sánh nhập cư và xuất cư, sau đó dùng khoảng cách giữa hai đường để giải thích di cư ròng.',
    'immigration|immigrants,emigration|emigrants,net',
  ],
  [
    'Internet Users as percentage of population',
    'internet',
    'So sánh ba nước ở đầu và cuối kỳ. Nhấn mạnh việc Canada vượt Hoa Kỳ.',
    'canada,mexico,usa|us|united states',
  ],
  [
    'The table below shows the results of surveys in 2000, 2005 and 2010 about one university.',
    'university',
    'Đối chiếu sự tăng mạnh ở tài liệu điện tử và tỷ lệ không đổi ở cơ sở vật chất.',
    'electronic,facilities,77%|77',
  ],
  [
    'The chart below shows how frequently people in the USA ate in fast food restaurants between 2003 and 2013.',
    'fastFood',
    'Hai nhóm chiếm tỷ trọng cao nhất đổi thứ hạng. Mô tả chúng trước rồi nhóm hai cực tần suất.',
    'week|weekly,month|monthly,2013',
  ],
]
const staticWriting = [
  [
    'The table below gives information on consumer spending on different items in five different countries in 2002.',
    'spending',
    'So sánh các cực trị trong từng nhóm chi tiêu. Đối chiếu Thổ Nhĩ Kỳ và Ireland với nhóm chi ít hơn.',
    'turkey,italy,sweden,spain',
  ],
  [
    'The pie charts below show the proportions of carbohydrates, protein and fat in three different diets.',
    'diet',
    'Carbohydrate tăng qua ba chế độ trong khi protein giảm. Chất béo giữ ở mức một phần năm trong hai chế độ đầu.',
    'carbohydrates|carbs,protein,fat',
  ],
  [
    'The table below shows the proportion of different categories of families living in poverty in Australia in 1999.',
    'poverty',
    'Tìm tỷ lệ chung rồi so sánh nhóm có và không có con, người sống một mình và các cặp đôi.',
    '11%,parents|parent,couples|couple',
  ],
  [
    'The chart below shows the expenditure of two countries on consumer goods in 2010.',
    'goods',
    'Gom các mặt hàng Anh chi nhiều hơn. Dành đoạn sau cho máy tính và nước hoa.',
    'cars,cameras,computers,perfume',
  ],
  [
    'The chart below shows the total number of Olympic medals won by twelve different countries.',
    'medals',
    'Mô tả hai quốc gia đứng đầu, sau đó chọn nhóm vượt 500 huy chương và cơ cấu nổi bật của Trung Quốc.',
    'usa|united states|us,soviet union,china',
  ],
]

function writingPractice(entries: string[][], start: number) {
  return entries.map(([subject, plot, why, terms], i) => ({
    ...write(
      (i === 0 ? 'Luyện tập' : 'Bài tập về nhà ' + i) +
        ' · Viết đoạn thân bài (mô tả, so sánh số liệu).\n' +
        subject,
      samples[start + i],
      why,
      terms.split(','),
      plot,
    ),
    paragraph: true,
    key: [253, 253, 253, 254, 254, 259, 260, 260, 260, 261][start + i],
  }))
}

const practicePatterns = (start: number, end: number) =>
  trends.slice(start, end).map(([a, b], index) => {
    const id = 'ABCDEFGHIJ'[index + start]
    const note =
      id === 'H' ? 'Đường nằm ngang thể hiện số ca ổn định.' : 'Đối chiếu hướng và mức độ biến động.'
    return write(
      'Biểu đồ ' +
        id +
        ' · Viết hai cách mô tả, lần lượt dùng động từ + trạng từ và tính từ + danh từ.',
      a + '\n' + b,
      note + ' Sau “there was” cần một cụm danh từ.',
      [],
      'trend' + id,
    )
  })

export const bodyChapters: Chapter[] = [
  {
    title: 'Diễn tả xu hướng',
    subtitle: 'Từ loại và cấu trúc mô tả biến động',
    chart: 'line',
    lessons: [
      unit(
        'Từ động từ sang danh từ · Bài tập 4',
        [67],
        249,
        [],
        [
          'Hoàn thành bảng với thể danh từ của động từ ở thì quá khứ. Viết cả mạo từ khi cần.',
          'Đổi từ loại giúp bạn viết nhiều cách cho cùng một xu hướng. Có từ giữ nguyên gốc, có từ thay đổi hoàn toàn.',
        ],
        'rose → a rise',
        'Sau there was có thể đặt tính từ chỉ mức độ trước danh từ.',
        changes.map(([v, n], i) =>
          blank(
            v + ' → …',
            n,
            i === 15
              ? 'Growth thường dùng như danh từ không đếm được.'
              : 'Danh từ chỉ một lần biến động thường dùng với a hoặc an.',
            i === 2
              ? ['a levelling-off', 'a leveling off', 'a levelling off']
              : i === 4
                ? ['a soar', 'a surge', 'a dramatic rise', 'a steep rise', 'a sharp increase']
                : i === 5
                  ? ['a plummet', 'a plunge', 'a dramatic fall', 'a sharp decline', 'a sharp drop']
                  : [],
          ),
        ),
      ),
      unit(
        'Từ trạng từ sang tính từ · Bài tập 5',
        [67, 68],
        250,
        [],
        [
          'Hãy viết thể tính từ của những trạng từ sau. Kiểm tra chính tả bằng từ điển.',
          'Đa số trường hợp, để tạo ra một tính từ, bạn chỉ cần bỏ đi đuôi -ly của trạng từ. Một số từ cần thay đổi cách viết.',
        ],
        'sharply → sharp · stably → stable',
        'Thử đặt từ vừa viết trước rise hoặc drop.',
        [
          'dramatically',
          'steadily',
          'considerably',
          'negligibly',
          'remarkably',
          'gradually',
          'continually',
          'significantly',
        ].map((v, i) =>
          blank(
            v + ' → …',
            adjectives[i],
            i === 0
              ? 'Bỏ -ally trong dramatically.'
              : i === 1
                ? 'Đổi -ily thành -y.'
                : i >= 2 && i <= 4
                  ? 'Đổi -ly cuối từ thành -le.'
                  : 'Bỏ hậu tố -ly để có tính từ.',
          ),
        ),
      ),
      unit(
        'Tỷ lệ người cao tuổi · Bài tập 6',
        [68, 69],
        250,
        ['elderly'],
        [
          'There + was/were + adj + N + in + noun phrase. Danh từ chỉ thay đổi đứng sau be, tiếp theo là đối tượng.',
          'Subject + witnessed/saw/observed/underwent + adj + N. Đưa đối tượng được mô tả lên đầu câu.',
        ],
        'The price of oil witnessed a sharp drop from 2000 to 2008.',
        'Đối chiếu mức đầu và cuối đoạn được yêu cầu trước khi chọn tính từ.',
        [
          [
            'Japan, trước 2000',
            'There was a slight decline in the proportion of elderly people in Japan.',
            'decline|fall|drop',
          ],
          ['Japan, sau 2020', 'The figure saw a sudden increase.', 'increase|rise|jump'],
          [
            'USA, 1940–2040',
            'There was a gradual rise in the percentage of elderly people in USA.',
            'rise|increase',
          ],
          ['Sweden, 1940–2040', 'The figure rose overall.', 'growth|increase|rise'],
          ['Japan, 1940–1960', 'There was a marginal fall.', 'fall|decline|drop'],
        ].map(([s, a, c]) =>
          write(
            'Dùng tính từ và danh từ mô tả thay đổi ở ' + s + '.',
            a,
            'Tính từ bổ nghĩa cho danh từ chỉ xu hướng. Với giai đoạn dự báo, bạn có thể dùng is projected to hoặc is expected to.',
            [c],
          ),
        ),
      ),
      unit(
        'Hai cách viết cho một xu hướng · A–E',
        [69, 70],
        250,
        ['trendA', 'trendB', 'trendC', 'trendD', 'trendE'],
        [
          'Bài tập 7 yêu cầu mô tả mỗi hình theo hai cách. Xác định đường tăng, giảm hay dao động, sau đó chọn mức độ.',
        ],
        'The price rose gradually. → There was a gradual rise in the price.',
        'Trạng từ mô tả động từ. Tính từ mô tả danh từ.',
        practicePatterns(0, 5),
      ),
      unit(
        'Dao động và ổn định · F–J',
        [70, 71],
        251,
        ['trendF', 'trendG', 'trendH', 'trendI', 'trendJ'],
        [
          'Tiếp tục bài tập 7. Quan sát cả biên độ dao động và quãng thời gian đường biểu diễn nằm ngang.',
        ],
        'fluctuated mildly → a mild fluctuation',
        'Kiểm tra mốc trên trục ngang và đơn vị của từng hình.',
        practicePatterns(5, 10),
      ),
    ],
  },
  {
    title: 'Giới từ và thì',
    subtitle: 'Mức thay đổi, thời gian và chia động từ',
    chart: 'line',
    lessons: [
      unit(
        'From, to và by · Bài tập 8',
        [72, 73, 74, 75, 76],
        251,
        ['london', 'declineTo', 'declineBy', 'sportCost', 'sports'],
        [
          'Sau danh từ, dùng an increase in + đối tượng hoặc an increase of + mức tăng. Sau động từ, dùng increased by + lượng thay đổi. From … to … ghi mức đầu và mức cuối.',
          'Dùng in với tháng hoặc năm, over và during với khoảng thời gian, between … and … với hai mốc. Begin at, end at, stand at nêu giá trị.',
          'Điền 21 chỗ trống theo từng cụm. Chọn trong in, at, between … and, from … to, by, during, of.',
        ],
        'From April to May, the figure declined to 15%.',
        'To trả lời “đến mức nào?”, by trả lời “thay đổi bao nhiêu?”.',
        fill(sports, '').map((t, i) => ({ ...t, plot: i ? 'sports' : 'sportCost' })),
      ),
      unit(
        'Giới từ theo ngữ cảnh · Bài tập 9',
        [76, 77],
        251,
        [],
        [
          'Hoàn thành câu với giới từ thích hợp. Có thể dùng lại một từ.',
          'For · at · on · to · in · by · from · between · of · up · down · with · and · during.',
        ],
        'Sales of iPhones declined in January.',
        'Xác định từ đứng ngay trước chỗ trống. Đó là danh từ, động từ hay một phần của cụm cố định?',
        fill(prepositions, '').map((t, i) => ({
          ...t,
          key: i < 9 ? 251 : 252,
          alternatives: i === 17 ? ['over'] : [],
        })),
      ),
      unit(
        'Chọn thì theo trục thời gian · Bài tập 10',
        [78, 79],
        252,
        ['internet'],
        [
          'Nhìn tiêu đề và hai trục để xác định phạm vi thời gian. Mốc đã qua dùng quá khứ đơn. Dự đoán dùng tương lai. Không có mốc thời gian thường dùng hiện tại đơn.',
          'Hiện tại hoàn thành nói về kết quả tới nay. Hiện tại hoàn thành tiếp diễn nhấn mạnh diễn biến kéo dài. Tương lai hoàn thành đi với hạn hoàn tất.',
          'Điền đoạn mô tả với rose to, were, used, reached, was (hai lần).',
        ],
        'Oil prices have been decreasing since July.',
        'Căn cứ vào chủ ngữ và mốc thời gian để chọn động từ.',
        fill(
          [
            [
              'In 1999, the proportion of people using the Internet in the USA ___ about 20%.',
              'was',
              'Proportion là danh từ số ít.',
            ],
            [
              'The figures for Canada and Mexico ___ lower, at about 10% and 5% respectively.',
              'were',
              'Figures là số nhiều.',
            ],
            [
              'In 2005, Internet usage in both the USA and Canada ___ around 70% of the population.',
              'rose to',
              'Dùng rose to trước mốc đạt được.',
            ],
            [
              '… while the figure for Mexico ___ just over 25%.',
              'reached',
              'Reach nhận trực tiếp một giá trị.',
            ],
            [
              'By 2009, the percentage of Internet users ___ highest in Canada.',
              'was',
              'The percentage chia số ít.',
            ],
            [
              'Almost 100% of Canadians ___ the Internet, compared to about 80% of Americans and only 40% of Mexicans.',
              'used',
              'Số liệu thuộc năm 2009. Dùng quá khứ đơn.',
            ],
          ],
          '',
        ),
      ),
      unit(
        'Quá khứ đơn và hiện tại hoàn thành · Bài tập 11',
        [80],
        252,
        ['students'],
        [
          'Điền vào chỗ trống những động từ trong ngoặc chia ở thì quá khứ đơn hoặc hiện tại hoàn thành.',
        ],
        'The price of oil fell from $150 in Jan 2014 to $50 in Jan 2015.',
        'Since nối mốc quá khứ với hiện tại. In + năm đã qua giới hạn hành động trong quá khứ.',
        fill(
          [
            [
              'The chart shows the percentage of American students who ___ (use) illicit drugs since 2000.',
              'have used',
              'Who thay cho students, nên dùng have.',
            ],
            [
              'The proportion of female students who have ever used illicit drugs ___ (increase) by more than 50% since 2000.',
              'has increased',
              'Chủ ngữ là the proportion. Dùng has với since.',
            ],
            [
              'In 2010, the percentage of American male students reported to be using drugs ___ (rise) to 50%.',
              'rose',
              'Năm 2010 đã kết thúc. Quá khứ của rise là rose.',
            ],
            [
              'From the graph we can see that illicit drug use among American female students ___ (rise) each year.',
              'has risen',
              'Use là danh từ số ít, risen là quá khứ phân từ.',
            ],
            [
              'The percentage of male students who used illicit drugs ___ (be) greater than the percentage of female students from 2000 to 2010.',
              'was',
              'Khoảng thời gian đã khép lại.',
            ],
            [
              'However, American female students ___ (overtake) male students in drug usage since 2010.',
              'have overtaken',
              'Students số nhiều. Quá khứ phân từ là overtaken.',
            ],
            [
              'The overall drug-use rate among American students ___ (grow) each year and the most significant rise ___ (occur) between 2000 and 2005.',
              'has grown / occurred',
              'Xu hướng kéo dài đến nay dùng has grown. Mốc 2000–2005 dùng occurred.',
            ],
          ],
          '',
        ),
      ),
    ],
  },
  {
    title: 'Thân bài biểu đồ động',
    subtitle: 'Bài mẫu, luyện viết và bài tập về nhà',
    chart: 'mixed',
    lessons: [
      unit(
        'Phân tích bài mẫu · Dân số từ 65 tuổi',
        [81],
        81,
        ['elderly'],
        [
          'Đọc đề và quan sát ba đường. Tách chi tiết đã xảy ra khỏi dự đoán, sau đó viết bài trước khi so với bài viết hoàn chỉnh.',
        ],
        'The graph below shows the proportion of the population aged 65 and over between 1940 and 2040 in three different countries.',
        'Đọc lại đoạn dự báo để nhận ra cách tác giả so sánh ba giá trị cuối kỳ.',
        [
          {
            ...write(
              'Viết báo cáo hoàn chỉnh về tỷ lệ dân số từ 65 tuổi ở ba quốc gia.',
              samples[10],
              'Chia thân bài thành hai đoạn để tách số liệu quá khứ và dự báo.',
              ['japan', 'sweden', 'usa|america|us', '1940', '2040'],
            ),
            report: true,
          },
        ],
      ),
      unit(
        'Lượng phát thải và di cư quốc tế',
        [82, 83],
        253,
        ['acid', 'migration'],
        [
          'Bắt đầu bằng mức của các nhóm tại mốc đầu tiên. Sau đó chọn mức thay đổi lớn và những điểm khác biệt về xu hướng.',
        ],
        'The figure for net migration was around 160,000.',
        'Đơn vị của hai biểu đồ khác nhau. Kiểm tra lại trước khi viết.',
        writingPractice(dynamicWriting, 0).slice(0, 2),
      ),
      unit(
        'Internet, giáo dục và thức ăn nhanh',
        [83, 84],
        254,
        ['internet', 'university', 'fastFood'],
        [
          'Với bảng số liệu hoặc biểu đồ cột có nhiều năm, hãy tìm xu hướng theo từng hàng hoặc từng nhóm cột trước khi so sánh.',
        ],
        'The figures for Canada and Mexico were lower.',
        'Chọn hình theo câu hỏi trong thẻ Luyện tập.',
        writingPractice(dynamicWriting, 0).slice(2),
      ),
    ],
  },
]
const forms = [
  ['busy', 'busier', 'the busiest'],
  ['cheap', 'cheaper', 'the cheapest'],
  ['comfortable', 'more comfortable', 'the most comfortable'],
  ['common', 'more common', 'the most common'],
  ['crowded', 'more crowded', 'the most crowded'],
  ['dangerous', 'more dangerous', 'the most dangerous'],
  ['economical', 'less economical', 'the least economical'],
  ['expensive', 'less expensive', 'the least expensive'],
  ['far', 'further', 'the furthest'],
  ['fast', 'faster', 'the fastest'],
  ['good', 'better', 'the best'],
  ['healthy', 'healthier', 'the healthiest'],
  ['interesting', 'less interesting', 'the least interesting'],
  ['noisy', 'noisier', 'the noisiest'],
  ['popular', 'less popular', 'the least popular'],
  ['quiet', 'quieter', 'the quietest'],
  ['successful', 'more successful', 'the most successful'],
  ['tall', 'taller', 'the tallest'],
  ['difficult', 'more difficult', 'the most difficult'],
  ['high', 'higher', 'the highest'],
  ['useful', 'less useful', 'the least useful'],
  ['easy', 'easier', 'the easiest'],
  ['intelligent', 'more intelligent', 'the most intelligent'],
  ['well-paid', 'better-paid', 'the best-paid'],
]
const opposites = [
  'quiet|idle',
  'expensive|costly',
  'uncomfortable',
  'rare|uncommon',
  'empty|uncrowded',
  'safe',
  'wasteful|uneconomical',
  'cheap|inexpensive',
  'near|close',
  'slow',
  'bad',
  'unhealthy',
  'boring|uninteresting|dull',
  'quiet|silent',
  'unpopular',
  'noisy|loud',
  'unsuccessful',
  'short',
  'easy',
  'low',
  'useless',
  'difficult|hard',
  'unintelligent|stupid',
  'poorly paid|low paid|badly paid',
]
const comparisons = [
  ['Coffee in the UK / expensive / France', 'Coffee in the UK is much more expensive than in France.'],
  [
    'The cost of a coffee in Spain / low / France',
    'The cost of a coffee in Spain is slightly cheaper than in France.',
  ],
  [
    'The cost of a coffee in Spain / high / Portugal',
    'The cost of a coffee in Spain is much higher than in Portugal.',
  ],
  ['Coffee in Latvia / cheap / Portugal', 'Coffee in Latvia is cheaper than in Portugal.'],
  [
    'The cost of coffee in France / expensive / Latvia',
    'The cost of coffee in France is much more expensive than in Latvia.',
  ],
]
const negatives = [
  [
    'The Fratton Road library was less busy than the one in Commercial Road in March.',
    'The Fratton Road library was not as busy as the one in Commercial Road in March.',
  ],
  ['hamburgers £2 / french fries £1.90', 'French fries are not as expensive as hamburgers.'],
  ['Majorca 30 degrees / Castellon 35 degrees.', 'Majorca is not as hot as Castellon.'],
  [
    'southern trains 125 mph / northern trains 100 mph.',
    'Northern trains are not as fast as southern trains.',
  ],
  [
    'Monster Hits Records sold 230,000 CDs in 1990, whereas Crooners plc sold 225,000.',
    'Crooners plc was not as successful as Monster Hits Records in 1990.',
  ],
  [
    'A hundred couples chose the name James in 2000, while just 20 couples opted for the name Peter.',
    'The name Peter was not as popular as the name James in 2000.',
  ],
  [
    'It costs an average of £95 to spend a night in a hotel in Paris, as opposed to over £150 in Zurich.',
    'A night in a hotel in Paris is not as expensive as a night in a Zurich hotel.',
  ],
  [
    'The temperature in Rawai Island was much lower than in Phuket, at 15 degrees and 25 degrees respectively.',
    'The temperature in Rawai Island was not as high as in Phuket.',
  ],
]
function notAs([p, a]: string[]) {
  return write(
    'Viết lại với not as … as. ' + p,
    a,
    'Đặt đối tượng có mức thấp hơn ở đầu câu. Giữ tính từ nguyên dạng giữa hai từ as.',
    ['not as'],
  )
}
const corrections = [
  [
    'Saudi Arabia fell significantly to 270 million barrels a year. (oil production)',
    'Oil production in Saudi Arabia fell significantly to 270 million barrels a year.',
    'oil production|oil produced',
    'The amount of oil produced in Saudi Arabia fell significantly to 270 million barrels a year.',
    'Saudi Arabia’s oil production fell significantly to 270 million barrels a year.',
  ],
  [
    '2000 to 2010 saw DVDs drop from 70% to 60%. (purchased)',
    '2000 to 2010 saw the number of DVDs purchased drop from 70% to 60%.',
    'purchased|purchase',
    '2000 to 2010 saw the purchase of DVDs drop from 70% to 60%.',
  ],
  [
    'Electricity, gas and water supply fell dramatically to only 0.5 million tonnes in 2007. (emissions)',
    'Emissions from electricity, gas and water supply fell dramatically to only 0.5 million tonnes in 2007.',
    'emissions',
  ],
  [
    'Overall, both immigration and emigration rose between 1999 to 2008. (rates)',
    'Overall, both immigration and emigration rates rose between 1999 and 2008.',
    'rates',
  ],
  [
    'People who used the Internet increased in each country over the period shown. (number)',
    'The number of people who used the Internet increased in each country over the period shown.',
    'number',
  ],
  [
    'The biggest change was seen in the households without a car. (proportion)',
    'The biggest change was seen in the proportion of households without a car.',
    'proportion',
  ],
  [
    'Consumer spent on food, drinks and tobacco was noticeably higher in Turkey. (spending)',
    'Consumer spending on food, drinks and tobacco was noticeably higher in Turkey.',
    'spending',
  ],
  [
    'From 1980 to 1990, scientists and technicians in industrialised countries almost doubled to about 70 per 1000 people. (number)',
    'From 1980 to 1990, the number of scientists and technicians in industrialized countries almost doubled to about 70 per 1000 people.',
    'number',
  ],
  [
    'The percentage of household water use in South America was higher than other parts of the world. (those)',
    'The percentage of household water use in South America was higher than those in other parts of the world.',
    'those|that',
  ],
  [
    'An average home in Madrid rose by a further 2%. (cost)',
    'The cost of an average home in Madrid rose by a further 2%.',
    'cost',
  ],
]
export const staticChapters: Chapter[] = [
  {
    title: 'Biểu đồ tĩnh',
    subtitle: 'So sánh hơn và so sánh nhất',
    chart: 'bar',
    lessons: [
      unit(
        'Biến đổi tính từ · Bài tập 1',
        [85, 86, 87, 88],
        255,
        ['goods', 'reasons', 'spending'],
        [
          'Biểu đồ tĩnh mô tả số liệu trong cùng một khung thời gian hoặc không ghi thời gian. Hãy so sánh điểm giống, khác, cao và thấp.',
          'Dùng so sánh hơn với hai đối tượng. Dùng so sánh nhất để đặt một đối tượng trong cả nhóm. Viết cả hai dạng, ngăn bằng dấu /.',
        ],
        'Cheetahs are faster than tigers. The tiger is the largest of the four big cats.',
        'Tính từ ngắn thường thêm -er/-est. Tính từ dài thường dùng more/less và the most/the least.',
        forms.map(([v, c, s]) => {
          const variants =
            v === 'far'
              ? ['farther / the farthest']
              : v === 'healthy'
                ? ['more healthy / the most healthy']
                : v === 'well-paid'
                  ? ['more well-paid / the most well-paid', 'less well-paid / the least well-paid']
                  : []
          if (c.startsWith('less ')) variants.push('more ' + v + ' / the most ' + v)
          if (c.startsWith('more ')) variants.push('less ' + v + ' / the least ' + v)
          return blank(
            v + ' → so sánh hơn / so sánh nhất',
            c + ' / ' + s,
            'Kiểm tra cách đổi đuôi và mạo từ the trước dạng so sánh nhất.',
            variants,
          )
        }),
      ),
      unit(
        'Quy tắc và câu so sánh · Bài tập 2–3',
        [88, 89],
        undefined,
        [],
        [
          'Từ tận cùng bằng phụ âm + y chuyển y thành i trước -er và -est. Với từ ngắn như hot, gấp đôi phụ âm cuối. Good, bad, far và little có dạng bất quy tắc.',
          'Viết câu so sánh hơn cho từng cặp. Đây là bài mở, bạn có thể chọn tính từ khác để diễn đạt ý riêng.',
        ],
        'The countryside is quieter than the city.',
        'Sau tính từ so sánh hơn dùng than để giới thiệu đối tượng thứ hai.',
        [
          blank(
            'Bài 2 · Nêu quy luật chuyển đổi và ví dụ về hai tính từ trái nghĩa trong nhóm ở bài 1.',
            'Tính từ ngắn thường thêm -er và -est. Với tính từ dài, thêm more và the most. Cheap và expensive là hai từ trái nghĩa.',
            'Đây là gợi ý bổ sung cho câu hỏi thảo luận.',
          ),
          ...[
            ['the city / the countryside', 'The city is busier than the countryside.'],
            ['cricket / football', 'Football is more popular than cricket.'],
            ['New York / Paris', 'New York is larger than Paris.'],
            [
              'learning grammar / learning vocabulary',
              'Learning grammar is more difficult than learning vocabulary.',
            ],
            [
              'travelling business class / travelling economy class',
              'Travelling business class is more expensive than travelling economy class.',
            ],
            ['a plane / a bicycle', 'A plane is faster than a bicycle.'],
          ].map(([p, a]) =>
            write(p, a, 'Ví dụ bổ sung. Đảm bảo hai vế song song và dùng than.', ['than']),
          ),
        ],
      ),
      unit(
        'Từ trái nghĩa · Bài tập 2',
        [87, 88],
        undefined,
        [],
        [
          'Xem lại 24 tính từ của bài tập 1. Hãy tìm một tính từ trái nghĩa cho mỗi từ rồi đặt cả hai vào một cặp câu so sánh.',
          'Một tính từ có thể có nhiều từ trái nghĩa tùy ngữ cảnh.',
        ],
        'Cheap ↔ expensive · More expensive ↔ less expensive',
        'Một từ có thể có nhiều từ trái nghĩa, tùy theo đại lượng đang so sánh.',
        forms.map(([word], i) => {
          const [a, ...others] = opposites[i].split('|')
          return blank(
            'Tìm từ trái nghĩa với “' + word + '”.',
            a,
            'Cặp từ gợi ý là ' + word + ' ↔ ' + [a, ...others].join(', ') + '.',
            others,
          )
        }),
      ),
      unit(
        'So sánh giá cà phê · Bài tập 4–5',
        [89, 90],
        256,
        ['coffee'],
        [
          'Dựa vào giá một cốc cà phê ở năm quốc gia để viết câu so sánh theo gợi ý, sau đó điền các chỗ trống.',
        ],
        'The most expensive coffee is in the UK.',
        'Dùng slightly cho chênh lệch nhỏ và much cho chênh lệch lớn.',
        [
          ...comparisons.map(([p, a]) =>
            write(p, a, 'Chú ý mức chênh lệch và thứ tự hai quốc gia.', ['than']),
          ),
          ...fill(
            [
              ['The most expensive coffee is in ___, £2.90.', 'the UK'],
              ['The second most expensive is in ___, where it costs ___.', 'France / £2'],
              ['Coffee in ___ is the third ___, at ___.', 'Spain / most expensive / £1.90'],
              ['The next ___ coffee is ___, ___.', 'most expensive / in Portugal / at £1'],
              ['The least ___.', 'expensive coffee is in Latvia, at just 35p.'],
            ],
            'Đọc từ thanh dài nhất tới thanh ngắn nhất. Chú ý 35p bằng £0.35.',
          ),
        ],
      ),
    ],
  },
  {
    title: 'So sánh và tương phản',
    subtitle: 'Cấu trúc tương đương và từ nối',
    chart: 'pie',
    lessons: [
      unit(
        'Not as … as · Bài tập 6–7',
        [90, 91],
        256,
        [],
        [
          'Dùng similar to hoặc the same as để nói hai giá trị gần nhau hoặc bằng nhau. Để diễn đạt mức thấp hơn, dùng Subject 1 + is/are not as + adjective + as + Subject 2.',
        ],
        'Coffee in France is not as expensive as in the UK.',
        'Đảo đúng vị trí khi chuyển từ câu so sánh hơn.',
        negatives.slice(0, 4).map(notAs),
      ),
      unit(
        'Môn học yêu thích · Bài tập 8–9',
        [91, 92],
        256,
        ['subjects'],
        [
          'Viết ba câu so sánh dữ liệu về môn học yêu thích của học sinh nam. Sau đó viết lại bốn câu với high, popular, expensive hoặc successful.',
        ],
        'Subject 1 is not as popular as Subject 2.',
        'Phân biệt đại lượng được so sánh và đối tượng sở hữu đại lượng đó.',
        [
          ...[
            'Science is not as popular as physical education.',
            'English is not as popular as technology.',
            'Mathematics is not as popular as science.',
          ].map((a, i) =>
            write(
              'Bài 8 · Câu so sánh ' + (i + 1) + ' theo biểu đồ môn học.',
              a,
              'Có thể chọn hai môn khác. So sánh đúng thứ tự tỷ trọng.',
            ),
          ),
          ...negatives.slice(4).map((pair) => ({ ...notAs(pair), key: 257 })),
        ],
      ),
      unit(
        'Phân biệt từ nối · Bài tập 10–12',
        [92, 93],
        257,
        [],
        [
          'Whereas và while nối hai mệnh đề. Compared to, as opposed to và in comparison with thường đi trước danh từ hoặc cụm danh từ.',
        ],
        'Prices in the UK are high compared to prices in Canada and Australia.',
        'Kiểm tra vế sau từ nối có động từ chính hay không.',
        [
          ...fill(
            [
              [
                '1a · Monster Hits Records sold 230,000 CDs in 1990, while Crooners plc sold 225,000.',
                'while',
              ],
              [
                '1b · Monster Hits Records sold 230,000 CDs in 1990, as opposed to Crooners plc, who sold 225,000.',
                'as opposed to',
              ],
              [
                '2a · A hundred couples chose the name James in 2000, whereas just 20 couples opted for the name Peter.',
                'whereas',
              ],
              [
                '2b · A hundred couples chose the name James in 2000, compared to 20 who opted for the name Peter.',
                'compared to',
              ],
            ],
            'Tìm từ hoặc cụm từ nối hai ý tương phản.',
          ).map((t) => ({ ...t, prompt: 'Tìm từ nối trong câu ' + t.prompt })),
          {
            ...blank(
              'Bài 11 · Whereas và while khác với compared to và as opposed to ở điểm nào?',
              'Whereas và while nối mệnh đề. Compared to và as opposed to thường đứng trước danh từ hoặc cụm danh từ.',
              'While và whereas nối hai mệnh đề. Sau compared to có thể dùng cụm danh từ.',
            ),
            key: 93,
          },
          write(
            'Sửa lỗi: Just 10% of first-time buyers said they needed a garage, as opposed to 30% said a large kitchen was necessary.',
            'Just 10% of first-time buyers said they needed a garage, as opposed to 30% who said a large kitchen was necessary.',
            'Thêm who để tạo mệnh đề quan hệ bổ nghĩa cho 30%.',
            ['who said'],
          ),
          write(
            'Sửa lỗi: Just 10% of first-time buyers said they needed a garage, whereas 30% who said a large kitchen was necessary.',
            'Just 10% of first-time buyers said they needed a garage, whereas 30% said a large kitchen was necessary.',
            'Bỏ who để có chủ ngữ và vị ngữ trực tiếp sau whereas.',
            ['whereas'],
          ),
        ],
      ),
      unit(
        'Nối ý và đọc bảng khí đốt · Bài tập 13–14',
        [94, 95, 96],
        257,
        ['gas'],
        [
          'Hoàn thành bốn câu với ý tưởng phù hợp. Sau đó quan sát bảng tiêu thụ và sản xuất khí đốt năm 2001.',
          'Chọn trong times more, nearly the same, lowest, however, biggest, while, least, far more, just under và than.',
        ],
        'Although 15% of the French read novels, only 5% of the British do.',
        'In contrast, in comparison, however và on the other hand cũng có thể tạo liên kết giữa các câu.',
        [
          ...[
            ['Five hundred people owned a dog, while', '250 kept fish as pets.'],
            [
              'A meal at Rosie’s costs £20, as opposed to',
              'dinner at Sloppy Joe’s, which costs just £5',
            ],
            [
              'Fifteen per cent of people aged between 18 and 30 said they visited Barcelona for the nightlife, compared to',
              '75% who said they went for the architecture.',
            ],
            [
              'The majority of doctors said they found their jobs satisfying, whereas',
              'less than a quarter of politicians said they felt content.',
            ],
          ].map(([p, a], i) =>
            write(
              'Viết lại cả câu và hoàn thành ý sau. ' + p + ' …',
              p + ' ' + a,
              i === 0
                ? 'Hai vế dùng cùng thì quá khứ đơn, với owned và kept.'
                : 'Có thể bổ sung ý khác, miễn đúng cấu trúc sau từ nối.',
            ),
          ),
          ...fill(
            [
              ['New Zealand consumed the ___ gas at approximately 5 million tonnes.', 'least'],
              ['The former Soviet Union produced the ___ amount at 0.4 million tonnes.', 'lowest'],
              [
                'The USA was the ___ consumer and producer of gas at 600 million tonnes and 500 respectively.',
                'biggest',
              ],
              ['The USA consumed and produced ___ natural gas than any other country.', 'far more'],
              ['South Korea consumed 18.9 million tonnes of gas, ___, it produced none.', 'however'],
              [
                'China’s consumption and production of oil were ___ at 24.3 and 25.0 respectively.',
                'nearly the same',
              ],
              [
                'The USA, the Former Soviet Union, Japan and South Korea all consumed more gas ___ they produced.',
                'than',
              ],
              ['Australia consumed four ___ gas than New Zealand.', 'times more'],
              [
                '___ Zealand produced 5.1 million tonnes of gas, South Korea produced none.',
                'while',
                'Đề in thiếu New trước Zealand. While nối hai mệnh đề trái chiều.',
              ],
              ['New Zealand consumed ___ 5 million tonnes of gas.', 'just under'],
            ],
            'Đối chiếu đúng cột consumption hoặc production. Xác định giá trị cao nhất, thấp nhất và độ chênh.',
          ).map((t, i) => ({ ...t, key: i < 3 ? 257 : 258 })),
        ],
      ),
    ],
  },
  {
    title: 'Tỷ lệ và luyện viết',
    subtitle: 'Sửa lỗi, phân tích mẫu và viết thân bài',
    chart: 'table',
    lessons: [
      unit(
        'Xác định đúng đối tượng · Bài tập 15',
        [96, 97, 98, 99, 100],
        258,
        ['australia', 'travel'],
        [
          'Dùng percent với một con số cụ thể và percentage khi nói về tỷ lệ. Có thể dùng account for, make up, comprise hoặc constitute trước một tỷ lệ.',
          'Phải xác định cái gì đang được đo lường. Bản thân hamburger không tăng, lượng tiêu thụ mới là đại lượng tăng. Viết lại câu sai bằng từ trong ngoặc.',
        ],
        'The consumption of hamburgers increased dramatically from 10 to 100 times per year.',
        'Kiểm tra danh từ trung tâm trước khi chia động từ.',
        corrections.map(([p, a, c, ...alternatives], i) => ({
          ...write(
            p,
            a,
            'Đặt đại lượng đo được làm trung tâm cụm danh từ. Kiểm tra lại đơn vị và giới từ của đại lượng này.',
            [c],
          ),
          alternatives,
          key: i < 8 ? 258 : 259,
        })),
      ),
      unit(
        'Cách tiếp cận tin tức · Bài tập 16',
        [100, 101],
        259,
        ['news'],
        [
          'Đọc câu trả lời mẫu, sau đó chỉ ra cách tác giả dùng so sánh hơn, so sánh nhất, từ nối và tỷ lệ.',
        ],
        samples[11],
        'Tìm dấu hiệu ngôn ngữ trong câu, sau đó đối chiếu với hai biểu đồ.',
        [
          blank(
            'Trích một cách so sánh hơn trong bài.',
            'other methods such as radio and print are used less in comparison with the UK',
            'Trong câu này, less thể hiện mức thấp hơn khi so sánh hai quốc gia.',
            [
              'while in the UK over a third of people access the news online, in Brazil the figure is more than half.',
              'over twice as many people read the news in print in the former, compared with the latter.',
              'the share of people who get their news on the radio is more than three times as high in the UK as in Brazil',
            ],
          ),
          ...fill(
            [
              ['Xác định cụm từ so sánh nhất.', 'the most prominent features of'],
              [
                'Liệt kê các từ nối trong bài mẫu.',
                'Overall, while, in comparison with, compared with, Similarly',
              ],
              [
                'Chỉ ra hai cách diễn tả tỷ lệ bằng phân số.',
                'over a third of people, two fifths of the UK population',
              ],
            ],
            'Đọc cả câu để xác định cách diễn đạt trong ngữ cảnh.',
          ),
        ],
      ),
      unit(
        'Chi tiêu và dinh dưỡng',
        [102, 103],
        259,
        ['spending', 'diet'],
        [
          'Viết đoạn thân bài mô tả và so sánh số liệu. Với bảng, ưu tiên các cực trị. Với biểu đồ tròn, tìm thành phần lớn nhất và nhỏ nhất.',
        ],
        'Out of the five countries, consumer spending on food, drinks and tobacco was noticeably higher in Turkey.',
        'Nhóm những đối tượng có đặc điểm chung trong cùng một đoạn.',
        writingPractice(staticWriting, 5).slice(0, 2),
      ),
      unit(
        'Hộ gia đình, hàng hóa và huy chương',
        [103, 104],
        260,
        ['poverty', 'goods', 'medals'],
        [
          'Đối chiếu các loại gia đình, so sánh mức chi của hai quốc gia, sau đó nhóm các quốc gia theo số huy chương. Mỗi câu tương ứng một đề độc lập.',
        ],
        'The figure for couples was much lower, at only 7%.',
        'Phân biệt giá trị tuyệt đối, tỷ lệ và đơn vị của từng hình.',
        writingPractice(staticWriting, 5).slice(2),
      ),
    ],
  },
]
