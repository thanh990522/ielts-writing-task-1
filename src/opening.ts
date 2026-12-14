import type { Chapter, Lesson } from './course.ts'
import { blank, write, unit } from './textbook.ts'
import { intro, overview, choices } from './keys.ts'

const figures = ['buyers', 'bracket', 'skittles', 'staff', 'facebook', 'mobile']
const topics = [
  'UK immigration, emigration and net migration, 1999–2008',
  'UK acid rain emissions, 1990–2007',
  'Carbohydrates, protein and fat in three different diets',
  'Consumer spending on different items in five different countries in 2002',
  'The process of waste paper recycling',
  'The development of Chorleywood village between 1868 and 1994',
]
const introPlots = ['migration', 'acid', 'diet', 'spending', 'paper', 'map']
const terms = [
  'migration|immigration,emigration,uk|united kingdom',
  'acid rain,emissions|emitted,uk|united kingdom',
  'carbohydrates,protein,fat',
  'spending|expenditure,countries',
  'paper,recycling|recycled|recycle',
  'chorleywood|chorletwood,village,development|growth|grew|developed',
]
const prompts = [
  'The given graph illustrates UK acid rain emissions, measured in millions of tones, from four different sectors between 1990 and 2007.',
  'The pie charts compare the proportion of carbohydrates, protein and fat in three different diets.',
  'The table shows percentages of consumer spending on different items in five different countries in 2002.',
  'The flow chart shows the process of waste paper recycling.',
  'The map indicates the development of the village called Chorletwood between 1868 and 1994.',
]
const rewrite = (home: boolean) =>
  (home ? intro : prompts).map((a, i) => {
    const n = home ? i : i + 1
    return write(
      (home ? 'Bài tập về nhà ' : 'Bài tập 2 · Đề ') + (i + 1) + ' · Viết lại mở bài.\n' + topics[n],
      a,
      (home
        ? ''
        : n === 1
          ? 'Sách in “tones”. Đơn vị trên hình là tonnes. '
          : n === 5
            ? 'Đáp án trang 242 in “Chorletwood”. Tên trên bản đồ là Chorleywood. '
            : '') + 'Kiểm tra loại hình, đối tượng, địa điểm và khoảng thời gian nếu có.',
      terms[n].split(','),
      introPlots[n],
    )
  })
const menu = ['Line graph', 'Diagram', 'Column graph', 'Pie chart', 'Bar chart', 'Table']
const crit = [
  'Task Achievement',
  'Coherence and Cohesion',
  'Lexical Resource',
  'Grammatical Range and Accuracy',
]
const overPlots = ['migration', 'acid', 'diet', 'daily', 'paper', 'phone', 'courses']
const overTopics = [
  ...topics.slice(0, 3),
  'Average time spent by UK males and females on different daily activities',
  topics[4],
  'UK telephone calls by category, 1995–2002',
  'Evening courses at an adult education centre in 2009 and the ages of participants',
]
const feature = 'Nêu các đặc điểm chính. Dành số liệu minh họa chi tiết cho phần thân bài.'
const uk =
  'Overall, the UK spent more money on consumer goods than France in the period given. Both the British and the French spent most of their money on cars whereas the least amount of money was spent on perfume in the UK compared to cameras in France.'
const classification = ['cars', 'reasons', 'courses', 'education', 'underground', 'migration', 'diet']
const level = 'Chú ý danh từ đếm được và không đếm được, số ít và số nhiều.'
export const openingChapters: Chapter[] = [
  {
    title: 'Nền tảng Task 1',
    subtitle: 'Dạng đề, bố cục và tiêu chí chấm điểm',
    chart: 'access',
    lessons: [
      unit(
        'Nhận diện 6 dạng biểu đồ',
        [12, 13, 14, 15],
        242,
        figures,
        [
          'Trong 20 phút, bạn cần viết báo cáo ít nhất 150 từ dựa trên thông tin cho sẵn. Hãy thử nhận diện từng hình trước khi đọc số liệu.',
          'Introduction giới thiệu nội dung bằng cách diễn đạt lại đề. Overview nêu hai đặc điểm chính. Body thường gồm hai đoạn mô tả và so sánh các chi tiết.',
          'Graph và chart có thể dùng thay phiên nhau. Figure có thể chỉ mọi dạng hình.',
        ],
        'The table shows the percentage of mobile phone owners using various mobile phone features.',
        'Báo cáo chỉ mô tả những gì hình thể hiện. Bạn không cần viết kết bài hoặc đưa ra quan điểm cá nhân.',
        menu.map((a, i) => ({
          ...blank(
            'Bài tập 1 · Hình ' +
              (i + 1) +
              ' thuộc dạng nào? Viết tên tiếng Anh.\nPie Chart · Bar Chart · Diagram · Table · Line Graph · Column Graph',
            a,
            [
              'Các điểm được nối thành đường.',
              'Sơ đồ cho thấy mối liên hệ giữa các nhánh.',
              'Các cột đứng có chung đường cơ sở.',
              'Mỗi lát hình tròn biểu thị một tỷ lệ.',
              'Các thanh nằm ngang thể hiện các nhóm tuổi.',
              'Số liệu được xếp theo hàng và cột.',
            ][i],
            [
              ['line chart'],
              ['process diagram'],
              ['column chart', 'vertical bar chart', 'bar chart'],
              ['pie graph'],
              ['horizontal bar chart', 'bar graph'],
              ['data table'],
            ][i],
          ),
          plot: figures[i],
        })),
      ),
      unit(
        'Đọc tiêu chí chấm điểm',
        [16, 17, 18],
        undefined,
        [],
        [
          'Đọc bảng mô tả từng mức điểm trong sách. Đánh dấu điều bạn đã làm được và điều còn thiếu trong từng tiêu chí.',
          'Task Achievement xem xét mức độ đáp ứng đề. Coherence and Cohesion xét bố cục và cách liên kết ý. Lexical Resource xét từ vựng. Grammatical Range and Accuracy xét độ đa dạng và chính xác của ngữ pháp.',
        ],
        'The figure increased steadily. There was a steady increase in the figure.',
        'Khi tự sửa, hãy kiểm tra nội dung và thứ tự ý trước khi sửa từ và cấu trúc câu.',
        crit.map((a, i) =>
          blank(
            'Tự kiểm tra · Tiêu chí nào đánh giá ' +
              [
                'mức độ đáp ứng đề',
                'bố cục và liên kết ý',
                'vốn từ',
                'phạm vi và độ chính xác của ngữ pháp',
              ][i] +
              '? Viết tên tiếng Anh.',
            a,
            'Xem mô tả trong bảng tiêu chí ở trang 16–18.',
            [['TA'], ['CC', 'Coherence & Cohesion'], ['LR'], ['GRA']][i],
          ),
        ),
      ),
      unit(
        'Diễn đạt lại câu hỏi',
        [19, 20, 21, 22, 23],
        242,
        ['leisure', ...introPlots.slice(1)],
        [
          'Tìm loại biểu đồ, đối tượng, thời gian và địa điểm. Giữ nguyên thông tin khi diễn đạt lại câu hỏi.',
          'Có thể dùng shows, illustrates, indicates, gives information about hoặc compares. Bỏ below khi giới thiệu hình. Đọc ví dụ về thời gian rảnh trước khi thử năm đề.',
        ],
        'The bar chart illustrates the amount of leisure time enjoyed by males and females in different employment categories.',
        'Dùng động từ số ít cho the chart, số nhiều cho the charts.',
        rewrite(false),
      ),
      unit(
        'Chọn cách diễn đạt chính xác',
        [24, 25, 26, 27],
        242,
        [],
        [
          'Dùng number of với danh từ đếm được và amount of với danh từ không đếm được. Proportion và percentage mô tả tỷ lệ. The figure for có thể đứng trước một đối tượng hoặc một nhóm.',
          'Compare cần các đối tượng để so sánh. Khi giới thiệu thông tin về một chủ đề, dùng give hoặc provide information about.',
        ],
        'The graph compares the population in 2000 and 2013.',
        level,
        [
          ...choices.map(([a, b], i) =>
            blank(
              'Bài tập 3 · Chọn A hoặc B.\nA. ' + a + '\nB. ' + b,
              'BBABAAAA'[i],
              [
                'Students là danh từ đếm được.',
                'The graph đi với illustrates.',
                'People đi với how many.',
                'So sánh dân số ở hai mốc bằng in … and …',
                'Chỉ có một đối tượng, dùng gives information about.',
                '23% biểu thị tỷ lệ.',
                'Proportion thể hiện tỷ trọng của nhóm tuổi.',
                'Imprisonment đi với figures for.',
              ][i],
              ['BBABAAAA'[i] === 'A' ? a : b],
            ),
          ),
          ...[
            'The graph provides information about the income trends of four cafes over the last year.',
            'The line graph gives information on UK people attend cinema.',
            'The paragraph gives information from a 2008 report about people in the USA have consumed since 1980.',
            'The table below gives information on the country of origin where the visitors came from.',
          ].map((s, i) => ({
            ...blank(
              'Bài tập 4 · True hay False?\n' + s,
              i === 0 || i === 3 ? 'True' : 'False',
              [
                'Cụm provides information about đi với danh từ.',
                'Sửa thành UK people attending / who attend cinema.',
                'Đáp án trang 243 thêm how many trước people. Xem nguyên câu trong sách.',
                'Đáp án trong sách là True.',
              ][i],
              i === 0 || i === 3 ? ['đúng', 'T'] : ['sai', 'F'],
            ),
            key: i < 2 ? 242 : 243,
          })),
          write(
            'Bài tập 4 · Giải thích và sửa lỗi “UK people attend cinema” bằng một mệnh đề quan hệ.',
            'The line graph gives information on UK people who attend cinema.',
            'Dùng who attend hoặc rút gọn thành attending.',
            ['who attend|attending'],
          ),
          {
            ...write(
              'Bài tập 4 · Giải thích và sửa câu sai. The paragraph gives information from a 2008 report about people in the USA have consumed since 1980.',
              'The paragraph gives information from a 2008 report about how many people in the USA have consumed since 1980.',
              'Mẫu in thêm how many để mở đầu mệnh đề sau about. Cần kiểm tra ngữ cảnh để xác định đối tượng được tiêu thụ.',
              ['how many', 'usa'],
            ),
            key: 243,
          },
        ],
      ),
    ],
  },
  {
    title: 'Viết mở bài',
    subtitle: 'Paraphrase đề bài và chọn từ phù hợp',
    chart: 'line',
    lessons: [
      unit(
        'How many và how much',
        [27, 28],
        243,
        [],
        [
          'Dùng how + mệnh đề. Hãy xác định danh từ đếm được trước khi chọn many hay much.',
          'Khi dùng the number of hoặc the amount of, mệnh đề quan hệ bổ sung thông tin cho danh từ.',
        ],
        'The graph gives information about how many people were employed in India.',
        level,
        [
          blank(
            'Bài tập 5 · The graph shows information about how many p… v… Australia, over an eight-year period between 2000 and 2008.',
            'people visited',
            'Sau how many là danh từ số nhiều và động từ.',
          ),
          blank(
            'The graph illustrates data about the number of p… w… v… Australia, over an eight-year period between 2000 and 2008.',
            'people who visited',
            'Who mở đầu mệnh đề bổ nghĩa cho people.',
          ),
          ...[
            'The graph shows information about how much coffee was produced in Kenya between 1999 and 2006.',
            'The graph highlights data about the amount of coffee which was produced in Kenya, over a seven-year period between 1999 and 2006.',
          ].map((a, i) =>
            write(
              'Bài tập 6 · Viết mở bài cho “Coffee production in Kenya, 1999–2006” với ' +
                (i ? 'the amount of' : 'how much') +
                '.',
              a,
              'Coffee là danh từ không đếm được. Dùng was produced để diễn đạt sản lượng.',
              [i ? 'amount of' : 'how much', 'coffee', 'kenya'],
            ),
          ),
        ],
      ),
      unit(
        'Chuyển đổi cấu trúc câu',
        [29],
        243,
        [],
        [
          'Với mỗi chủ đề ở bảng, viết hai câu. Trong câu đầu sử dụng how many hoặc how much. Trong câu thứ hai dùng the number of hoặc the amount of.',
        ],
        'The graph shows data about the number of people who were unemployed in India and Brazil between 1995 and 2000.',
        'Spending có thể đổi thành expenditure. Rate có thể diễn đạt bằng percentage khi nói về tỷ lệ phần trăm.',
        ['how many', 'the number of', 'how much', 'the amount of'].map((phrase, i) =>
          write(
            'Bài tập 7 · Dùng “' +
              phrase +
              '” để giới thiệu ' +
              (i < 2
                ? 'DVD sales, UK and USA (2005–2008).'
                : 'Chocolate production, Colombia (1997–2007).'),
            'The graph shows ' +
              (i % 2 ? 'data' : 'information') +
              ' about ' +
              phrase +
              (i < 2 ? ' DVDs' : ' chocolate') +
              (i % 2 ? ' which' : '') +
              (i < 2
                ? ' were sold in the UK and the USA between 2005 and 2008.'
                : ' was produced in Colombia between 1997 and 2007.'),
            i < 2
              ? 'DVDs là danh từ đếm được số nhiều.'
              : 'Đáp án trang 243 để dấu ba chấm. Câu này đã điền thêm thời gian theo đề.',
            [phrase, i < 2 ? 'dvds' : 'chocolate'],
          ),
        ),
      ),
      unit(
        'Năm thành phần của mở bài',
        [29, 30, 31],
        243,
        ['online', 'elderly'],
        [
          'Tách đề thành Subject, Verb, What, When và Where. Đổi các cụm từ có thể diễn đạt tương đương, giữ nguyên tên riêng.',
          'Dùng between … and … hoặc from … to … cho hai mốc. Nếu chỉ có hai thời điểm so sánh, dùng in … and … .',
        ],
        'The table shows consumption rates from 2001 to 2004.',
        'Kiểm tra đủ cả độ tuổi và khoảng thời gian khi diễn đạt lại đề về dân số.',
        [
          'The line graph',
          'compares',
          'the percentage of people aged 65 or more',
          'over a period of 100 years',
          'in three different countries',
        ].map((a, i) => ({
          ...blank(
            'Bài tập 8 · Viết lại phần ' +
              ['Subject', 'Verb', 'What', 'When', 'Where'][i] +
              ' trong câu sau.\nThe graph below shows the proportion of the population aged 65 and over between 1940 and 2040 in three different countries.',
            a,
            'Tham khảo cách chia năm cột ở trang 243. Các cụm tương đương cũng có thể phù hợp.',
          ),
          plot: 'elderly',
        })),
      ),
      unit(
        'Sở hữu ô tô ở Anh',
        [32],
        244,
        ['cars'],
        ['Đọc đề, tìm đơn vị trên trục dọc rồi nhìn chú thích để biết từng đường biểu thị điều gì.'],
        'The graph below gives information about car ownership in Britain from 1971 to 2007.',
        'Khoảng thời gian có thể được diễn đạt bằng độ dài thay cho cặp năm.',
        [
          write(
            'Bài tập 9 · Viết đoạn mở bài cho biểu đồ.',
            'The graph shows changes in the number of cars per household in Great Britain over a period of 36 years.',
            'Từ 1971 đến 2007 là 36 năm. Các nhóm phân loại hộ theo số ô tô.',
            ['cars|car', 'household|households', 'britain|british'],
          ),
        ],
      ),
      unit(
        'Thực hành viết 6 mở bài',
        [33, 34, 35],
        244,
        introPlots,
        [
          'Lần lượt viết mở bài cho sáu đề. Xác định biểu đồ có mốc thời gian hay chỉ so sánh các nhóm tại một thời điểm.',
        ],
        'The chart gives information about …',
        'Với quy trình, chỉ cần giới thiệu sản phẩm và quá trình. Bản đồ cần tên địa điểm và thời gian.',
        rewrite(true),
      ),
    ],
  },

  {
    title: 'Viết Overview',
    subtitle: 'Tìm và nhóm các đặc điểm nổi bật',
    chart: 'bar',
    lessons: [
      unit(
        'Phân biệt biểu đồ động và tĩnh',
        [36, 37, 38, 39, 40],
        245,
        classification,
        [
          'Biểu đồ động mô tả thay đổi theo thời gian. Biểu đồ tĩnh mô tả một thời điểm hoặc không nêu thời gian.',
          'Nhìn đại lượng đang được so sánh. Một bảng có cột ghi năm khai trương vẫn có thể là biểu đồ tĩnh nếu mục đích là so sánh các thành phố.',
        ],
        'Dynamic chart · Static chart',
        'Với biểu đồ động hãy tìm xu hướng. Với biểu đồ tĩnh hãy tìm điểm giống và khác.',
        classification.map((plot, i) => {
          const dynamic = [0, 3, 5].includes(i)
          return {
            ...blank(
              'Bài tập 1 · Xác định nhóm biểu đồ ' + (i + 1) + ' là động hay tĩnh.',
              dynamic ? 'Động' : 'Tĩnh',
              dynamic
                ? 'Dữ liệu được theo dõi qua nhiều thời điểm.'
                : 'Dữ liệu so sánh các nhóm trong cùng một khung thời gian.',
              dynamic
                ? ['dynamic', 'dynamic chart', 'biểu đồ động']
                : ['static', 'static chart', 'biểu đồ tĩnh'],
            ),
            plot,
          }
        }),
      ),
      unit(
        'Chọn hai đặc điểm chính',
        [40, 41, 42, 43],
        undefined,
        ['elderly', 'goods'],
        [
          'Động · Đi từ đầu tới cuối, quan sát chiều thay đổi chung, ngoại lệ và các cực trị.',
          'Tĩnh · So sánh giá trị cao nhất và thấp nhất, khác biệt đáng chú ý, tương đồng và ngoại lệ.',
          'Có thể mở đầu bằng Overall, It is clear that hoặc It can be seen that. Tránh diễn đạt bằng quan điểm cá nhân.',
        ],
        uk,
        'Viết hai đến ba câu rõ ý. ' + feature,
        [
          {
            ...write(
              'Bài tập 2 · Viết khái quát cho tỷ lệ người cao tuổi.',
              'It is clear that the proportion of elderly people increases in each country between 1940 and 2040. Japan is expected to see the most dramatic changes in its elderly population.',
              feature,
              ['japan', 'elderly|older|aged|65'],
              'elderly',
            ),
            key: 41,
          },
          {
            ...write(
              'Bài tập 3 · Chỉ ra những đặc điểm nổi bật nhất về chi tiêu của Anh và Pháp.',
              uk,
              feature,
              ['uk|british', 'france|french', 'cars'],
              'goods',
            ),
            key: 42,
          },
          ...[
            'Có bao nhiêu câu?',
            'Đoạn có đưa số liệu cụ thể vào không?',
            'Cách diễn đạt nào được dùng để mở đầu?',
          ].map((p, i) => ({
            ...blank(
              'Đọc ví dụ về hàng tiêu dùng. ' + p + '\n' + uk,
              ['2', 'Không', 'Overall'][i],
              feature,
              [['two', '2 câu', 'hai'], ['no', 'không có'], []][i],
            ),
            plot: 'goods',
            key: 42,
          })),
        ],
      ),
      unit(
        'Overview cho biểu đồ đường và cột',
        [44, 45, 46, 47, 48],
        246,
        ['cars', 'commute', 'divorce', 'museums', 'medals'],
        [
          'Đường · Nhìn nhóm dẫn đầu, xu hướng tăng giảm và vị trí tương đối ở hai đầu.',
          'Cột · Nếu dữ liệu thay đổi theo thời gian, hãy tìm xu hướng chung. Nếu các cột so sánh quốc gia, hãy tìm khác biệt lớn nhất.',
        ],
        'It is clear that … Also, while …',
        'Thử viết ra hai nhận xét ngắn trước khi ghép thành một đoạn.',
        [
          [
            'commute',
            'Phương tiện đi làm ở Anh',
            'It is clear that the car is by far the most popular means of transport for UK commuters throughout the period shown. Also, while the numbers of people who use the car and train increase gradually, the number of bus users falls steadily.',
            'car,train,bus',
          ],
          [
            'museums',
            'Khách tham quan ba bảo tàng',
            'Overall, it is clear that there were upward trends in the number of visitors to MET-New York and National-China museums over a 5-year period, while the figure for the visitors to Edo-Tokyo museum saw a significant decrease. Another noticeable point is that National was the most popular museum in 2005, although it had the lowest figure of three museums at the beginning of the period.',
            'met|new york,china|national,edo|tokyo',
          ],
          [
            'medals',
            'Huy chương Olympic',
            'It is clear that the USA is by far the most successful Olympic medal winning nation. It is also noticeable that the figures for gold, silver and bronze medals won by any particular country tend to be fairly similar.',
            'usa|us|united states,gold,silver,bronze',
          ],
        ].map(([plot, p, a, c], i) => ({
          ...write(
            'Bài tập ' + (i + 4) + ' · Phân tích và viết đoạn khái quát. ' + p + '.',
            a,
            feature,
            c.split(','),
            plot,
          ),
          paragraph: true,
          key: i === 2 ? 247 : 246,
        })),
      ),
      unit(
        'Hai cách đọc biểu đồ tròn',
        [48, 49, 50],
        247,
        ['hotel', 'school', 'energy'],
        [
          'Cách A · Tìm phần lớn nhất và nhỏ nhất. Cách B · So sánh thay đổi giữa các năm.',
          'Bài tập 7 yêu cầu đọc hai đoạn khái quát mẫu và xác định tác giả đã dùng cách nào.',
        ],
        'Teachers’ salaries made up the largest proportion of the school’s spending.',
        'Một đoạn khái quát có thể kết hợp cả hai cách.',
        [
          {
            ...blank(
              'Bài tập 7A · Đoạn đánh giá khách sạn dùng A, B hay cả hai?\nIt is clear that overall customer satisfaction increased considerably from 2005 to 2010. While most hotel guests rated customer service as satisfactory or poor in 2005, a clear majority described the hotel’s service as good or excellent in 2010.',
              'A / B',
              'Có cả sự thay đổi và nhóm chiếm phần lớn.',
              ['cả hai', 'A và B', 'both', 'AB'],
            ),
            plot: 'hotel',
          },
          {
            ...blank(
              'Bài tập 7B · Đoạn chi tiêu trường học dùng A, B hay cả hai?\nIt is clear that teachers’ salaries made up the largest proportion of the school’s spending in all three years (1981, 1991 and 2001). By contrast, insurance was the smallest cost in each year.',
              'A',
              'Đoạn chỉ xét khoản chi lớn nhất và nhỏ nhất.',
            ),
            plot: 'school',
          },
          ...[
            [
              'Nguồn năng lượng chính vào năm 1980?',
              'Oil',
              'Dầu chiếm 42%, tỷ lệ cao nhất.',
              'dầu',
              'dầu mỏ',
            ],
            [
              'Nguồn năng lượng chính vào năm 1990?',
              'Oil',
              'Dầu vẫn đứng đầu với 33%.',
              'dầu',
              'dầu mỏ',
            ],
            [
              'Nguồn nào sản xuất ra ít năng lượng nhất vào năm 1980?',
              'Hydroelectric power / nuclear power',
              'Hai nguồn có cùng tỷ lệ 5%.',
              'thủy điện và hạt nhân',
              'hydroelectric / nuclear',
              'nuclear and hydroelectric power',
              'thủy điện / hạt nhân',
            ],
            [
              'Nguồn nào sản xuất ra ít năng lượng nhất vào năm 1990?',
              'Hydroelectric power',
              'Thủy điện giữ mức 5%.',
              'hydroelectric',
              'thủy điện',
              'hydropower',
            ],
            [
              'Lượng năng lượng sản xuất bởi mỗi nguồn thay đổi nhiều hay ít giữa các năm?',
              'Ít',
              'Tỷ trọng thay đổi không quá 9 điểm phần trăm.',
              'slightly',
              'little',
              'a little',
            ],
            [
              'Có phải tất cả các nguồn năng lượng đều tăng giữa các năm không?',
              'Không',
              'Dầu và khí tự nhiên giảm tỷ trọng. Thủy điện không đổi.',
              'no',
              'không phải',
            ],
          ].map(([p, a, why, ...alt], i) => ({
            ...blank('Bài tập 8 · Phân tích · ' + p, a, why, alt),
            plot: 'energy',
            unordered: i === 2,
          })),
          write(
            'Bài tập 8 · Viết đoạn khái quát cho các nguồn năng lượng ở Mỹ.',
            'Overall, oil constituted the main source of energy production in both years, while hydroelectric power produced the least energy. There was a slight decrease in production from oil and natural gas, whereas an increase can be seen in the figures for coal and nuclear power.',
            feature,
            ['oil', 'hydroelectric|hydropower', 'coal', 'nuclear'],
            'energy',
          ),
        ],
      ),
      unit(
        'Đọc bảng theo nhóm',
        [51, 52, 53],
        247,
        ['underground', 'spending', 'income'],
        [
          'Chia sáu hệ thống tàu điện thành hai nhóm theo thời điểm mở cửa. Nhìn chiều dài tuyến và lượng khách để so sánh hai nhóm.',
          'Với bảng chi tiêu, hãy so sánh các nhóm chiếm tỷ lệ lớn và nhỏ qua các quốc gia.',
        ],
        'It is clear that the three oldest underground systems are larger and serve significantly more passengers than the newer systems.',
        'Đọc theo cột trước khi lựa chọn số liệu từng ô.',
        [
          write(
            'Bài tập 9 · Phân tích và viết khái quát về thu nhập hộ gia đình.',
            'Overall, it is evident that all five countries spend the majority of their income on food and drink and housing, but much less on clothing and entertainment.',
            feature,
            ['food', 'housing', 'clothing', 'entertainment'],
            'income',
          ),
        ],
      ),
      unit(
        'Quy trình, bản đồ và nhiều biểu đồ',
        [53, 54, 55],
        undefined,
        ['weather', 'map', 'travelUS', 'education'],
        [
          'Quy trình · Xác định có bao nhiêu giai đoạn, đầu vào và kết quả cuối. Bản đồ · Tóm lược các thay đổi chính.',
          'Với hai biểu đồ, viết một câu cho mỗi hình. Với ba hình trở lên, tìm hai đặc điểm chung.',
        ],
        'The process begins with the collection of information about the weather.',
        'Dùng từ chỉ trình tự để làm rõ các công đoạn.',
        [
          [
            'weather',
            'dự báo thời tiết',
            'There are four stages in the process, beginning with the collection of information about the weather. This information is then analysed, prepared for presentation, and finally broadcast to the public.',
            'weather,broadcast',
          ],
          [
            'map',
            'Chorleywood',
            'It is clear that the village grew as the transport infrastructure was improved. Four periods of development are shown on the map, and each of the populated areas is near to the main roads, the railway or the motorway.',
            'village,roads|railway|motorway',
          ],
          [
            'travelUS',
            'giao thông ở Mỹ',
            'It is clear that the principal reason why Americans travelled in 2009 was to commute to and from work. In the same year, the primary concern of Americans, with regard to the trips they made, was the cost of travelling.',
            'work,price|cost',
          ],
          [
            'education',
            'giáo dục và khoa học',
            'It is clear from the charts that the figures for developed countries are much higher than those for developing nations. Also, the charts show an overall increase in participation in education and science from 1980 to 1990.',
            'developing,developed|industrialised',
          ],
        ].map(([plot, p, a, c], i) => ({
          ...write(
            'Tự luyện theo ví dụ · Viết khái quát cho hình về ' + p + '.',
            a,
            feature,
            c.split(','),
            plot,
          ),
          key: [53, 54, 55, 55][i],
        })),
      ),
      unit(
        'Thực hành viết 7 đoạn khái quát',
        [56, 57, 58, 59],
        248,
        overPlots,
        [
          'Mỗi đề là một lần luyện độc lập. Đọc tiêu đề, chọn điểm nổi bật, viết Overview rồi so với mẫu.',
        ],
        'Overall, … It is also clear that …',
        'Đọc lại đoạn văn khi che số liệu. Người đọc có hình dung được nét chính không?',
        overview.map((a, i) => ({
          ...write(
            'Bài tập về nhà ' + (i + 1) + ' · Viết đoạn khái quát.\n' + overTopics[i],
            a,
            feature,
            [
              'immigration,emigration',
              'acid rain,electricity',
              'carbohydrates,protein',
              'men,women,sleep|sleeping',
              'paper,collection|collecting',
              'local,mobile|mobiles',
              'women,men,age|aged|older',
            ][i].split(','),
            overPlots[i],
          ),
          paragraph: true,
        })),
      ),
    ],
  },
]
const verbs = [
  ['decline', 'declined'],
  ['decrease', 'decreased'],
  ['double', 'doubled'],
  ['drop', 'dropped'],
  ['fall', 'fell'],
  ['go down', 'went down'],
  ['go up', 'went up'],
  ['grow', 'grew'],
  ['halve', 'halved'],
  ['improve', 'improved'],
  ['increase', 'increased'],
  ['jump', 'jumped'],
  ['plummet', 'plummeted'],
  ['plunge', 'plunged'],
  ['rise', 'rose'],
  ['rocket', 'rocketed'],
  ['shoot up', 'shot up'],
  ['soar', 'soared'],
  ['surge', 'surged'],
]
export const dynamicStart: Lesson[] = [
  unit(
    'Bốn nhóm động từ chỉ xu hướng',
    [60, 61, 62, 63, 64],
    249,
    ['internet', 'wildlife'],
    [
      'Phân biệt upward trend, downward trend, stable trend và fluctuation. Chú ý các đoạn bằng phẳng sau khi tăng (a plateau).',
      'Xếp từng động từ ở thì quá khứ vào nhóm A · tăng, B · giảm, C · tăng mạnh, D · giảm mạnh. Với double và halve, chú ý sự thay đổi gấp đôi hoặc còn một nửa.',
    ],
    'rise → rose · go down → went down',
    'Soared, plummeted đã bao hàm mức thay đổi mạnh. Đọc bảng trang 62–63 để phân biệt các từ gần nghĩa.',
    verbs.map(([v, a], i) => {
      const group = ['double', 'jump', 'rocket', 'shoot up', 'soar', 'surge'].includes(v)
        ? 'C'
        : ['plummet', 'plunge', 'halve'].includes(v)
          ? 'D'
          : ['decline', 'decrease', 'drop', 'fall', 'go down'].includes(v)
            ? 'B'
            : 'A'
      return blank(
        'Bài tập 1 · “' +
          v +
          '” ở quá khứ thuộc nhóm nào? A tăng, B giảm, C tăng mạnh, D giảm mạnh. Nhập nhóm / động từ quá khứ.',
        group + ' / ' + a,
        ([2, 8].includes(i)
          ? 'Động từ này không có trong bảng đáp án trang 249. Đây là gợi ý bổ sung. '
          : '') +
          v +
          ' → ' +
          a +
          '. Nhóm ' +
          group +
          '.',
        [a + ' / ' + group, ...([2, 8].includes(i) ? [(i === 2 ? 'A' : 'B') + ' / ' + a] : [])],
      )
    }),
  ),
  unit(
    'Trạng từ chỉ mức độ',
    [64, 65],
    249,
    [],
    [
      'Chọn trạng từ trong khung thích hợp với từng loại thay đổi. Chú ý sự khác nhau giữa tốc độ và mức độ.',
      'considerably · dramatically · gradually · marginally · negligibly · rapidly · remarkably · sharply · significantly · slightly · steadily · strikingly',
    ],
    'The price of oil rose gradually.',
    'Có thể có nhiều trạng từ cùng nhóm. Nhập đủ các từ, ngăn bằng dấu /.',
    [
      'dramatically',
      'slightly / marginally / negligibly',
      'significantly / considerably',
      'sharply / rapidly',
      'gradually',
      'remarkably / strikingly',
      'steadily',
    ].map((a, i) => ({
      ...blank(
        'Bài tập 2 · Trạng từ nào mô tả ' +
          [
            'một sự thay đổi lớn',
            'một sự thay đổi nhỏ',
            'một sự thay đổi trung bình',
            'một sự thay đổi nhanh',
            'một sự thay đổi chậm',
            'một nhận xét từ người viết',
            'một sự tăng hay giảm nhất quán',
          ][i] +
          '?',
        a,
        'Đối chiếu nhóm từ ở trang 249.',
      ),
      unordered: true,
    })),
  ),
  unit(
    'Động từ kết hợp trạng từ',
    [65, 66],
    249,
    ['elderly'],
    [
      'Chọn động từ biểu thị chiều thay đổi. Thêm trạng từ cho biết mức độ hoặc tốc độ.',
      'Sau is predicted to dùng động từ nguyên thể. Với mốc đã qua dùng quá khứ đơn.',
    ],
    'The price of oil has risen dramatically.',
    'Có thể đổi cụm động từ thành cụm tính từ và danh từ, chẳng hạn a noticeable increase.',
    [
      blank(
        '1. The proportions of elderly people in the USA and Sweden … over the next 50 years.',
        'rose gradually',
        'Rose là quá khứ của rise.',
      ),
      blank(
        '2. After 2020, the percentage of elderly people in Japan is predicted to …',
        'increase suddenly',
        'Giữ nguyên thể sau to.',
        ['increase rapidly', 'increase sharply'],
      ),
      blank(
        '3. The figures for Japan … between 1940 and 2000.',
        'fell gradually',
        'Dùng quá khứ đơn cho hai mốc đã qua.',
      ),
      blank(
        '4. From 1980 to 2020, the proportion of the population aged 65 and over in the USA …',
        'went down slightly',
        'Slightly chỉ mức giảm nhỏ.',
      ),
      blank(
        '5. After 2020, the percentage of elderly people in the USA is predicted to …',
        'grow significantly',
        'Sau to dùng grow.',
        ['grow considerably'],
      ),
    ],
  ),
]
