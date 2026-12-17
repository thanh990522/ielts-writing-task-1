import { workshops } from './book/workshops.ts'
import { sections } from './book/sections.ts'
import { openingChapters, dynamicStart } from './opening.ts'
import { bodyChapters, staticChapters } from './textbook.ts'

export type Chart = 'access' | 'line' | 'bar' | 'pie' | 'table' | 'mixed' | 'process' | 'map'

export interface Exercise {
  prompt: string
  answer: string
  why: string
  concepts: string[]
  grammar?: 'gap' | 'edit'
  essay?: boolean
  report?: boolean
  paragraph?: boolean
  short?: boolean
  advanced?: boolean
  chart?: Chart
  alternatives?: string[]
  unordered?: boolean
  plot?: string
  key?: number
}

export interface Lesson {
  title: string
  steps: string[]
  example: string
  tip: string
  tasks: Exercise[]
  chart?: Chart
  pages?: number[]
  plots?: string[]
  key?: number
}

export interface Chapter {
  title: string
  subtitle: string
  chart: Chart
  lessons: Lesson[]
}

function task(prompt: string, answer: string, why: string, ...concepts: string[]): Exercise {
  return { prompt, answer, why, concepts }
}

const supplemental: Chapter[] = [
  {
    title: 'Nền tảng Task 1',
    subtitle: 'Tổng quan và cấu trúc bài viết',
    chart: 'access',
    lessons: [
      {
        title: 'Đọc đề và xác định yêu cầu',
        steps: [
          'Trong IELTS Academic Writing Task 1, bạn viết báo cáo ít nhất 150 từ. Hãy dành khoảng 20 phút, gồm thời gian đọc đề, viết và kiểm tra. Mục tiêu là chọn đặc điểm chính, đưa số liệu minh họa và so sánh khi phù hợp.',
          'Trước khi viết, tìm bốn thông tin trong tiêu đề và trên hai trục. Đối tượng là hộ gia đình, đại lượng là tỷ lệ có Internet, đơn vị là phần trăm và thời gian là 2010–2020. Màu sắc phân biệt thành thị với nông thôn.',
          'Một mở bài gọn có thể dùng “The chart shows” + đại lượng + nhóm so sánh + thời gian. Dùng hiện tại đơn để giới thiệu hình và quá khứ đơn để kể lại số liệu đã xảy ra.',
        ],
        example:
          'The graph shows the percentage of households with internet access in urban and rural areas between 2010 and 2020.',
        tip: 'Đọc đúng mẫu số. 60% hộ gia đình ở thành thị khác với 60% dân số sống ở thành thị.',
        tasks: [
          task(
            'Viết một câu mở bài giới thiệu biểu đồ, gồm cả hai khu vực và khoảng thời gian.',
            'The graph compares the proportions of urban and rural households with internet access from 2010 to 2020.',
            '“Compares” đi với chủ ngữ số ít “the graph”. Dùng from … to … hoặc between … and … cho khoảng thời gian.',
            'graph|chart|figure|diagram',
            'urban|cities|towns',
            'rural|countryside',
            'households|homes|families',
            'internet|online|web',
          ),
          task(
            'Viết một câu cho biết tỷ lệ hộ có Internet ở thành thị vào năm 2010.',
            'In 2010, 60% of urban households had internet access.',
            'Dùng “had” cho mốc quá khứ. Cụm “of urban households” xác định nhóm được đo.',
            'urban|cities|towns',
            'households|homes|families',
            'internet|online|web',
          ),
        ],
      },
      {
        title: 'Xây dựng bố cục và viết Overview',
        steps: [
          'Thử chia bài thành bốn đoạn. Mở bài giới thiệu dữ liệu, Overview tóm lược bức tranh chung, hai đoạn thân bài giải thích các nhóm chi tiết bằng số liệu.',
          'Che các con số rồi nhìn hai đường từ trái sang phải. Cả hai cùng đi lên. Đường thành thị luôn cao hơn nhưng khoảng cách thu hẹp dần. Đây là những nhận xét đủ rộng để dùng trong Overview.',
          'Dành số liệu cụ thể cho thân bài. Chỉ mô tả điều hình thể hiện. Bạn có thể nhóm theo khu vực hoặc chia theo giai đoạn miễn là người đọc theo dõi được phép so sánh.',
        ],
        example:
          'Overall, internet access became more widespread in both areas, although urban households remained ahead throughout the period.',
        tip: 'Một Overview rõ thường chỉ cần một hoặc hai câu. Không cần lặp lại nó ở cuối bài.',
        tasks: [
          task(
            'Mở đầu bằng Overall và tóm tắt xu hướng chung của hai khu vực.',
            'Overall, internet access increased in both areas.',
            '“Both” bao quát hai khu vực. “Increased” nêu hướng thay đổi, chưa cần nêu số cụ thể.',
            'overall',
            'both|urban and rural|rural and urban|each|two',
            'increased|rose|grew|higher|upward|climbed|more widespread|went up',
          ),
          task(
            'So sánh khoảng cách giữa thành thị và nông thôn qua thời gian bằng một câu.',
            'The gap between urban and rural areas narrowed over time.',
            'Chênh lệch giảm từ 30 xuống 10 điểm phần trăm. “Narrowed” mô tả chính xác sự thu hẹp này.',
            'gap|difference|disparity',
            'narrowed|decreased|shrank|smaller|closed|fell|declined|reduced|diminished',
          ),
        ],
      },
      {
        title: 'Chọn số liệu và kiểm tra bài viết',
        steps: [
          'Chọn mốc đầu, mốc cuối và điểm thay đổi đáng chú ý. Nếu cần chứng minh nông thôn tăng nhanh hơn, hãy đặt hai mức tăng trong cùng một câu.',
          'Từ 30% lên 80% là tăng 50 điểm phần trăm. Muốn tính phần trăm tăng tương đối, phải chia chênh lệch cho giá trị ban đầu rồi nhân 100.',
          'Khi rà bài, kiểm tra bốn mặt thường được đánh giá. Task Achievement là mức độ đáp ứng đề. Coherence and Cohesion là bố cục và liên kết. Lexical Resource là cách dùng từ. Grammatical Range and Accuracy là độ đa dạng và chính xác về ngữ pháp.',
        ],
        example:
          'The rural figure climbed by 50 percentage points, compared with a rise of 30 points in urban areas.',
        tip: 'By giới thiệu mức thay đổi. To giới thiệu giá trị khi kết thúc.',
        tasks: [
          task(
            'Dùng from … to … để mô tả tỷ lệ hộ có Internet ở nông thôn từ năm đầu đến năm cuối. Chỉ viết hai tỷ lệ.',
            'The share of rural households with internet access rose from 30% to 80%.',
            'Sau from là giá trị đầu, sau to là giá trị cuối. Cả hai đều tính theo phần trăm.',
            'from',
            'to',
            'rural|countryside',
            'rose|grew|climbed|increased|went up',
          ),
          task(
            'Dùng by để nêu mức tăng ở thành thị trong cả giai đoạn, tính bằng điểm phần trăm.',
            'The urban figure increased by 30 percentage points.',
            '90 trừ 60 bằng 30 điểm phần trăm. Dùng “percentage points” sau con số.',
            'by',
            'urban|cities',
            'percentage points',
          ),
        ],
      },
    ],
  },
  {
    title: 'Line Graph',
    subtitle: 'Biểu đồ đường',
    chart: 'line',
    lessons: [
      {
        title: 'Nhận diện các xu hướng',
        steps: [
          'Mỗi điểm là một giá trị tại một mốc thời gian. Nối các điểm của cùng một nhóm để đọc hướng đi. Trên hình, lượng hành khách đi tàu tăng liên tục, còn lượng khách đi xe buýt giảm.',
          'Dùng rise, increase hoặc climb khi tăng. Dùng fall, decline hoặc drop khi giảm. Nếu đường ngang, thử remain stable at. Hãy đọc cả hai đầu của mỗi đoạn trước khi chọn động từ.',
        ],
        example: 'Rail travel became more popular over the period, while bus use declined.',
        tip: 'Rise là nội động từ. Dạng quá khứ là rose, còn quá khứ phân từ là risen.',
        tasks: [
          task(
            'Mô tả số khách đi tàu tăng từ 2016 đến 2018. Viết hai giá trị theo triệu, không cần ghi năm.',
            'Rail passenger numbers rose from 20 million to 35 million.',
            'Đơn vị trên trục là triệu lượt khách. Million sau số cụ thể không thêm s.',
            'rail|train|trains|railway',
            'rose|climbed|grew|went up|increased',
            'million',
          ),
          task(
            'Nêu xu hướng đi xe buýt trong toàn kỳ bằng một câu, không cần số liệu.',
            'The number of bus passengers fell throughout the period.',
            'Động từ chính chia theo “the number” ở số ít. Fell là quá khứ của fall.',
            'bus|buses',
            'fell|dropped|decreased|declined|downward|went down|reduction|drop|fall',
          ),
        ],
      },
      {
        title: 'Mô tả tốc độ và điểm giao nhau',
        steps: [
          'Độ dốc lớn gợi ý một thay đổi nhanh nếu các khoảng thời gian bằng nhau. Từ 2018 đến 2020, lượng khách tàu tăng thêm 25 triệu, mức tăng lớn nhất trong ba khoảng.',
          'Tại mốc 2018, tàu vẫn thấp hơn xe buýt. Năm 2020, tàu đã vượt lên. Biểu đồ không cho biết ngày hai giá trị bằng nhau nên dùng “between 2018 and 2020” hoặc “by 2020”.',
        ],
        example: 'By 2020, trains had overtaken buses as the more popular form of transport.',
        tip: 'Dùng động từ + trạng từ (rose sharply) hoặc tính từ + danh từ (a sharp rise).',
        tasks: [
          task(
            'Dùng một trạng từ mô tả mức tăng mạnh của khách tàu từ 2018 đến 2020. Ghi hai năm.',
            'Rail passenger numbers rose sharply between 2018 and 2020.',
            'Sharply bổ nghĩa cho động từ rose. “Between” đi với “and”.',
            'rail|trains|train',
            'rose|grew|climbed|increased|jumped',
            'sharply|rapidly|steeply|significantly|dramatically|substantially|considerably',
          ),
          task(
            'Dùng by và năm 2020 để diễn đạt việc tàu vượt xe buýt.',
            'By 2020, rail passenger numbers had overtaken those for buses.',
            'Dùng quá khứ hoàn thành để nhấn mạnh sự thay đổi đã xảy ra trước mốc đã cho.',
            'by',
            'rail|trains|train',
            'bus|buses',
            'exceeded|surpassed|overtaken|higher|more|outnumbered|overtook',
          ),
        ],
      },
      {
        title: 'Nhóm dữ liệu theo giai đoạn',
        steps: [
          'Tách giai đoạn khi thứ hạng thay đổi. Trong đoạn đầu, nêu chênh lệch năm 2016 và sự thu hẹp đến 2018. Đoạn sau tập trung vào vị trí dẫn đầu mới của tàu.',
          'Dùng while hoặc whereas để nối hai mệnh đề trái chiều. Khi hai con số theo đúng thứ tự hai đối tượng, có thể dùng respectively.',
        ],
        example:
          'In 2016, buses and trains carried 60 million and 20 million passengers respectively.',
        tip: 'Trước khi dùng respectively, kiểm tra lại thứ tự tên nhóm và thứ tự số liệu.',
        tasks: [
          task(
            'So sánh lượng khách đi xe buýt và tàu năm 2018 theo thứ tự đó, dùng respectively và ghi năm.',
            'In 2018, buses and trains carried 50 million and 35 million passengers respectively.',
            '50 triệu thuộc về xe buýt, 35 triệu thuộc về tàu. Respectively đặt sau cặp số liệu.',
            'respectively',
            'buses|bus',
            'train|rail|trains',
            'million',
          ),
          task(
            'Dùng while hoặc whereas so sánh tàu và xe buýt năm 2022, kèm số liệu và năm.',
            'In 2022, trains carried 70 million passengers, whereas buses carried 40 million.',
            'Hai mệnh đề đều có chủ ngữ và động từ. Có thể bỏ passengers ở vế thứ hai.',
            'while|whereas',
            'train|rail|trains',
            'bus|buses',
            'million',
          ),
        ],
      },
    ],
  },
  {
    title: 'Bar Chart',
    subtitle: 'Biểu đồ cột',
    chart: 'bar',
    lessons: [
      {
        title: 'Xếp hạng và chọn điểm nổi bật',
        steps: [
          'Đọc chú giải trước khi so chiều cao các cột. Ở đây mỗi câu lạc bộ có hai cột, tương ứng với hai nhóm tuổi trong cùng năm 2023. Không có sự chuyển động theo thời gian.',
          'Xác định cực trị của từng nhóm. Với học sinh 12–14 tuổi, bơi lội xếp đầu. Với nhóm 15–17 tuổi, âm nhạc phổ biến nhất. Dùng “the most popular” hoặc “the highest figure”.',
        ],
        example: 'Swimming was the most popular club among students aged 12 to 14.',
        tip: 'Tránh mô tả “tăng” khi đang so sánh hai nhóm độc lập tại một thời điểm.',
        tasks: [
          task(
            'Nêu câu lạc bộ phổ biến nhất ở nhóm lớn tuổi hơn. Dùng older students, không cần số liệu.',
            'Music was the most popular club among older students.',
            'Tính từ dài popular có dạng so sánh nhất là the most popular.',
            'music',
            'older students',
            'most popular|highest|first|favourite|favorite|preferred|most common',
          ),
          task(
            'Nêu số học sinh nhỏ tuổi hơn tham gia bơi lội. Dùng younger và một số liệu.',
            'Swimming attracted 80 younger students.',
            'Attracted nhận tân ngữ trực tiếp là số người tham gia.',
            'swimming|swim',
            'younger',
            'students|pupils|participants|members',
          ),
        ],
      },
      {
        title: 'So sánh gấp đôi và chênh lệch',
        steps: [
          'So sánh chênh lệch bằng phép trừ. Ở môn bơi, 80 trừ 40 bằng 40. Có thể dùng “40 more students … than …”. So sánh tỷ số bằng phép chia. 80 chia 40 bằng 2, tương ứng twice as many.',
          'Dùng many cho người hoặc vật đếm được, much cho khối lượng hoặc tiền và “twice the figure for” khi muốn tránh lặp tên đơn vị.',
        ],
        example: 'The figure for swimming in the younger group was twice that of the older group.',
        tip: '“Twice as many … as” cần đủ hai từ as. Tránh dùng “twice more” vì dễ gây hiểu nhầm.',
        tasks: [
          task(
            'Dùng twice as many so sánh hai nhóm tham gia bơi, gọi hai nhóm là younger và older.',
            'Twice as many younger students as older students joined the swimming club.',
            'Số học sinh là danh từ đếm được nên dùng many. Đặt nhóm có giá trị cao trước.',
            'twice as many',
            'younger',
            'older',
            'swimming|swim',
          ),
          task(
            'Nêu chênh lệch số người ở câu lạc bộ âm nhạc bằng more … than, dùng older và younger.',
            'There were 20 more older students than younger students in the music club.',
            '70 trừ 50 bằng 20. Số 20 đứng trước more để chỉ phần chênh.',
            'music',
            'more',
            'than',
            'older',
            'younger',
          ),
        ],
      },
      {
        title: 'Viết câu so sánh nhiều cột',
        steps: [
          'Tìm cặp cột có cùng giá trị để nhóm lại. Hai cột mỹ thuật đều là 30. Dùng “the same number of” để tránh liệt kê hai lần.',
          'Một đoạn thân bài có thể bắt đầu bằng điểm khác biệt nổi bật rồi kết bằng ngoại lệ. “By contrast” giúp chuyển từ hai nhóm có cách lựa chọn khác nhau sang nhóm có giá trị bằng nhau.',
        ],
        example:
          'By contrast, the art club attracted equal numbers of students from the two age groups.',
        tip: 'Phân biệt “30 in each group” với “30 in total”. Tổng số người ở câu lạc bộ mỹ thuật là 60.',
        tasks: [
          task(
            'Nêu số học sinh ở mỗi nhóm tham gia mỹ thuật. Dùng each và số liệu.',
            'The art club attracted 30 students from each age group.',
            'Sau each dùng danh từ đếm được số ít, ở đây là age group.',
            'art|arts',
            'each',
            'students|pupils|members',
          ),
          task(
            'Dùng respectively nêu số học sinh lớn tuổi hơn ở câu lạc bộ âm nhạc và bơi theo thứ tự đó.',
            'Music and swimming attracted 70 and 40 older students respectively.',
            'Các số cùng đơn vị có thể dùng chung cụm older students phía sau.',
            'music',
            'swimming',
            'respectively',
            'older',
          ),
        ],
      },
    ],
  },
  {
    title: 'Pie Chart',
    subtitle: 'Biểu đồ tròn',
    chart: 'pie',
    lessons: [
      {
        title: 'Đọc tỷ trọng trong một tổng thể',
        steps: [
          'Mỗi hình tròn đại diện cho 100% ngân sách của một năm. So sánh kích thước các phần trong cùng hình trước khi chuyển sang hình thứ hai.',
          'Với một khoản chi làm chủ ngữ, dùng account for, make up hoặc represent. Nếu chủ ngữ là tiền, có thể dùng “was spent on”.',
        ],
        example: 'Housing accounted for 40% of the household budget in 2010.',
        tip: 'Tỷ trọng tăng chưa đủ để kết luận số tiền thực tế tăng, vì tổng ngân sách có thể thay đổi.',
        tasks: [
          task(
            'Dùng accounted for để nêu tỷ trọng thực phẩm năm 2010, kèm năm.',
            'Food accounted for 25% of the budget in 2010.',
            'Account for đã bao gồm giới từ for. Theo sau tỷ lệ là of và tổng thể được xét.',
            'food',
            'accounted for',
            'budget|spending|expenditure|expenses',
          ),
          task(
            'Nêu khoản chi lớn nhất trong cả hai năm, không cần số liệu.',
            'Housing was the largest expense in both years.',
            'Dùng both years để nhấn mạnh thứ hạng được duy trì.',
            'housing|rent|accommodation',
            'largest|highest|biggest|most|greatest',
            'both|each',
          ),
        ],
      },
      {
        title: 'Diễn đạt bằng phân số',
        steps: [
          'Dùng a quarter cho 25%, a fifth cho 20% và two fifths cho 40%. Với 35%, có thể viết just over a third vì một phần ba xấp xỉ 33,3%.',
          'Nearly và just under biểu thị thấp hơn mốc. Just over biểu thị cao hơn một chút. Dùng exactly nếu tỷ lệ trùng khớp hoàn toàn.',
        ],
        example: 'Just over a third of the budget went towards housing in 2020.',
        tip: 'Khi tử số lớn hơn một, thêm s vào mẫu số, ví dụ two fifths.',
        tasks: [
          task(
            'Viết tỷ trọng chi cho đi lại năm 2020 bằng phân số, ghi năm.',
            'Transport made up a quarter of total spending in 2020.',
            'A quarter bằng 25%. Không cần lặp lại tỷ lệ phần trăm trong cùng câu.',
            'transport|transportation|travel',
            'a quarter|one quarter|one fourth',
          ),
          task(
            'Dùng a fifth mô tả phần dành cho thực phẩm năm 2020, ghi năm.',
            'In 2020, a fifth of the budget was spent on food.',
            'Chủ ngữ a fifth of the budget đi với was. Dùng spent on cho mục đích chi tiêu.',
            'food',
            'a fifth',
          ),
        ],
      },
      {
        title: 'Đối chiếu hai biểu đồ tròn',
        steps: [
          'So sánh các phần cùng màu qua hai năm. Nhà ở và thực phẩm cùng giảm 5 điểm phần trăm, trong khi đi lại tăng 10 điểm. Các khoản khác giữ nguyên.',
          'Nhóm các thay đổi cùng hướng thành một câu. Sau đó làm rõ trường hợp ngoại lệ bằng một mệnh đề ngắn.',
        ],
        example: 'The shares of housing and food both fell by five percentage points.',
        tip: 'Trong câu “the share of transport rose”, động từ chia theo share.',
        tasks: [
          task(
            'Mô tả sự thay đổi của đi lại bằng from … to … với hai tỷ lệ.',
            'The share of transport rose from 15% to 25%.',
            'Mốc sau cao hơn nên dùng rose, increased hoặc climbed.',
            'transport|travel|transportation',
            'from',
            'to',
            'increased|climbed|grew|rose|went up',
          ),
          task(
            'Nêu phần dành cho chi phí khác và điểm giống nhau giữa hai năm. Dùng một tỷ lệ.',
            'Other expenses remained constant at 20%.',
            'Dùng at sau remained constant để nêu giá trị được giữ nguyên.',
            'other|remaining|miscellaneous',
            'constant|same|stable|unchanged|steady|both',
          ),
        ],
      },
    ],
  },
  {
    title: 'Table',
    subtitle: 'Bảng số liệu',
    chart: 'table',
    lessons: [
      {
        title: 'Đọc bảng theo hàng và cột',
        steps: [
          'Xem tên từng hàng để biết đối tượng. Mỗi hàng là một thư viện. Ba cột ghi lượt mượn sách theo năm, tính bằng nghìn lượt. Số 45 tương ứng với 45.000 lượt mượn.',
          'Đọc theo cột để xếp hạng trong cùng một năm. Đọc theo hàng để theo dõi thay đổi của một thư viện.',
        ],
        example:
          'In 2019, Central recorded 45,000 book loans, the highest figure in the table for that year.',
        tip: 'Trong bài viết tiếng Anh, dấu phẩy phân cách hàng nghìn, còn dấu chấm phân cách phần thập phân.',
        tasks: [
          task(
            'Nêu số lượt mượn ở West trong năm 2019. Ghi năm và số lượt đầy đủ.',
            'West recorded 20,000 book loans in 2019.',
            'Nhân số trong bảng với 1.000 để có đơn vị lượt mượn.',
            'west',
            'loans|borrowed|lent|lending',
          ),
          task(
            'Nêu tên thư viện dẫn đầu ở cả ba mốc, không cần số liệu.',
            'Central had the highest number of loans throughout the period.',
            'Throughout diễn đạt sự duy trì thứ hạng qua các mốc.',
            'central',
            'most|highest|largest|first|led',
            'throughout|every|each|all|consistently|always',
          ),
        ],
      },
      {
        title: 'Gom nhóm và tìm ngoại lệ',
        steps: [
          'Central và West đều tăng qua cả ba mốc. East giảm rồi phục hồi. Viết nhận xét chung trước, sau đó tách East thành trường hợp riêng.',
          'Với ba giá trị liên tiếp, thử cấu trúc “fell from … to … before rising to …”. Sau before, dùng V-ing nếu hai hành động có cùng chủ ngữ.',
        ],
        example:
          'Loans increased steadily at Central and West, whereas East experienced a temporary decline.',
        tip: 'Recovered có thể đi với to để nêu mức mới. Recovered by cho biết mức tăng sau khi giảm.',
        tasks: [
          task(
            'Mô tả ba mốc ở East bằng before và số lượt đầy đủ, bỏ năm.',
            'Loans at East fell from 30,000 to 25,000 before rising to 35,000.',
            'Sau before dùng rising hoặc recovering. Số cuối cao hơn số ban đầu.',
            'east',
            'fell|decreased|dropped|declined',
            'before',
            'rising|climbing|recovering|increasing|rebounding|growing',
          ),
          task(
            'Nêu hai thư viện có số lượt mượn tăng liên tục, không cần số.',
            'Loans rose steadily at both Central and West.',
            'Dùng steadily hoặc consistently để nhấn mạnh xu hướng qua từng mốc.',
            'central',
            'west',
            'increased|rose|climbed|grew|growth|rise|upward',
          ),
        ],
      },
      {
        title: 'Tóm tắt bằng phép tính đơn giản',
        steps: [
          'Có thể so sánh mức tăng thay vì chép từng ô. Central tăng từ 45 lên 65 nghìn, West tăng từ 20 lên 40 nghìn. Mức tăng tuyệt đối bằng nhau dù tỷ lệ tăng khác nhau.',
          'Khi cộng các ô, bảo đảm chúng có cùng đơn vị và cùng năm. Năm 2023 có tổng cộng 65 + 35 + 40 = 140 nghìn lượt mượn.',
        ],
        example:
          'West doubled its lending, while the increase at Central was smaller in percentage terms.',
        tip: 'Chỉ đưa phép tính khi nó làm rõ một đặc điểm quan trọng.',
        tasks: [
          task(
            'Viết một câu cho biết mức tăng chung ở Central và West bằng số lượt đầy đủ, dùng by.',
            'Loans at Central and West each increased by 20,000.',
            'Each chỉ mức tăng riêng của từng thư viện. By đứng trước chênh lệch.',
            'central',
            'west',
            'by',
            'increased|rose|grew|went up|climbed',
          ),
          task(
            'Nêu tổng lượt mượn của ba thư viện năm 2023. Ghi năm và tổng số đầy đủ.',
            'In 2023, the libraries recorded a total of 140,000 loans.',
            'Dùng a total of hoặc in total để phân biệt số cộng gộp với số của từng thư viện.',
            'loans|borrowed|lent',
            'total|altogether|combined|together',
          ),
        ],
      },
    ],
  },
  {
    title: 'Mixed Charts',
    subtitle: 'Biểu đồ kết hợp',
    chart: 'mixed',
    lessons: [
      {
        title: 'Phân biệt hai đơn vị đo',
        steps: [
          'Đọc độc lập từng hình. Các cột thể hiện số khách của khách sạn, tính theo nghìn người. Đường biểu diễn tỷ lệ khách quay lại, tính theo phần trăm.',
          'Trong mở bài, giới thiệu cả hai đại lượng và khoảng thời gian chung. Chủ ngữ gồm hai biểu đồ đi với show hoặc illustrate.',
        ],
        example:
          'The charts illustrate the number of hotel guests and the percentage of returning visitors between 2018 and 2021.',
        tip: 'Dùng the number of với danh từ đếm được, the percentage of với tỷ trọng.',
        tasks: [
          task(
            'Viết câu mở bài có cả hai đại lượng và hai mốc năm.',
            'The charts show the number of hotel guests and the proportion of returning visitors from 2018 to 2021.',
            'Cặp number và proportion phân biệt quy mô tuyệt đối với tỷ lệ.',
            'number|total|many',
            'percentage|proportion|share|rate',
            'guests|visitors|customers',
            'returning|repeat|returned|came back',
          ),
          task(
            'Nêu số khách năm 2019. Ghi năm và số người đầy đủ.',
            'The hotel welcomed 50,000 guests in 2019.',
            'Cột cao 50 tương ứng với 50 nghìn khách.',
            'guests|visitors|customers',
          ),
        ],
      },
      {
        title: 'Viết Overview cho hai hình',
        steps: [
          'Ghi một nhận xét cho mỗi hình. Số khách tăng, giảm vào 2020 rồi đạt đỉnh ở mốc cuối. Tỷ lệ quay lại tăng liên tục.',
          'Liên kết hai nhận xét trong một hoặc hai câu. Năm 2020 là điểm đáng chú ý vì hai đại lượng thay đổi trái chiều.',
        ],
        example:
          'Overall, guest numbers fluctuated but ended at a peak, while the proportion of repeat visitors rose consistently.',
        tip: 'Chỉ kết luận về mối quan hệ nhân quả khi đề cung cấp thông tin giải thích.',
        tasks: [
          task(
            'Mô tả xu hướng của tỷ lệ khách quay lại trong toàn kỳ, không ghi số.',
            'The percentage of returning guests increased steadily.',
            'Tỷ lệ tăng đều qua các mốc nên dùng steadily.',
            'returning|repeat|returned',
            'share|percentage|proportion|rate',
            'increased|rose|climbed|grew|went up',
          ),
          task(
            'Xác định năm có lượng khách cao nhất và số khách đầy đủ.',
            'Guest numbers peaked at 60,000 in 2021.',
            'Dùng peaked at + số lượng, sau đó in + năm.',
            'peak|peaked|highest|most|maximum|largest',
            'guest|guests|visitors|customers',
          ),
        ],
      },
      {
        title: 'Nối số liệu giữa hai hình',
        steps: [
          'Chọn một năm làm điểm tựa. Năm 2020, khách sạn đón 30 nghìn khách và 40% trong số đó là khách quay lại. Đặt hai con số ở cạnh nhau giúp người đọc hiểu mẫu số.',
          'Dùng “of whom” cho một nhóm người vừa nêu. Với một vật hoặc nhóm vật, dùng “of which”.',
        ],
        example: 'In 2020, the hotel received 30,000 guests, 40% of whom were returning visitors.',
        tip: 'Một tỷ lệ lớn hơn có thể đi kèm số người nhỏ hơn nếu tổng số thay đổi.',
        tasks: [
          task(
            'Ghép hai số liệu năm 2018 với of whom. Ghi năm và số khách đầy đủ.',
            'In 2018, there were 40,000 guests, 20% of whom were returning visitors.',
            'Dùng dấu phẩy trước cụm tỷ lệ mở đầu mệnh đề quan hệ bổ sung.',
            'of whom',
            'guests|visitors|customers',
            'returning|repeat|returned',
          ),
          task(
            'Dùng while để mô tả hai thay đổi trái chiều trong năm 2020, chỉ ghi năm.',
            'In 2020, guest numbers fell while the proportion of returning visitors rose.',
            'Dùng fell cho số người và rose cho tỷ lệ quay lại. Mỗi đại lượng có động từ riêng.',
            'while',
            'fell|dropped|declined|decreased',
            'rose|grew|increased|climbed',
            'proportion|percentage|share|rate',
          ),
        ],
      },
    ],
  },
  {
    title: 'Process',
    subtitle: 'Sơ đồ quy trình',
    chart: 'process',
    lessons: [
      {
        title: 'Tìm điểm đầu và điểm cuối',
        steps: [
          'Lần theo mũi tên để xác định thứ tự. Quy trình ở đây đi từ chai đã qua sử dụng đến chai mới. Hình không có mũi tên quay lại nên hãy mô tả theo một chiều.',
          'Mở bài nêu sản phẩm và nguyên liệu. Overview cho biết số công đoạn chính cùng điểm đầu, điểm cuối.',
        ],
        example: 'The diagram shows how used plastic bottles are recycled into new ones.',
        tip: 'Mô tả đúng số bước trên hình. Một công đoạn có nhiều thao tác vẫn có thể được biểu diễn bằng một ô.',
        tasks: [
          task(
            'Viết mở bài với how để giới thiệu quy trình tái chế chai nhựa.',
            'The diagram illustrates how plastic bottles are recycled.',
            'How mở đầu mệnh đề có trật tự chủ ngữ + động từ. Chai nhựa nhận tác động nên dùng bị động.',
            'how',
            'plastic',
            'bottles',
            'recycled|processed|reused|converted|made',
          ),
          task(
            'Nêu số bước bằng chữ, mở đầu bằng Overall.',
            'Overall, the process consists of six stages.',
            'Dùng consists of, comprises hoặc involves trước số công đoạn.',
            'overall',
            'six',
            'stages|steps|phases',
          ),
        ],
      },
      {
        title: 'Dùng câu bị động',
        steps: [
          'Khi vật liệu là trọng tâm, đặt nó làm chủ ngữ. Với quy trình thông thường, dùng hiện tại đơn bị động gồm am, is hoặc are và quá khứ phân từ.',
          'Phân biệt bottles ở số nhiều với plastic ở số ít. Khi vật liệu đổi dạng, cập nhật tên gọi để tránh dùng it hoặc they thiếu rõ ràng.',
        ],
        example: 'The bottles are sorted and washed before they are shredded.',
        tip: 'Hai động từ bị động cùng chủ ngữ có thể dùng chung are, như trong are sorted and washed.',
        tasks: [
          task(
            'Diễn đạt hai công đoạn phân loại và rửa chai bằng một câu bị động.',
            'The bottles are sorted and washed.',
            'Dùng are cho bottles. Sorted và washed cùng là quá khứ phân từ.',
            'bottles',
            'are',
            'sorted|separated',
            'washed|cleaned',
          ),
          task(
            'Dùng the plastic làm chủ ngữ, mô tả công đoạn nấu chảy bằng bị động.',
            'The plastic is melted.',
            'Plastic là danh từ không đếm được ở đây nên dùng is melted.',
            'the plastic',
            'is',
            'melted',
          ),
        ],
      },
      {
        title: 'Liên kết các công đoạn',
        steps: [
          'Dùng initially ở bước đầu và finally ở bước cuối. Ở giữa, xen kẽ after, once và before để biểu thị quan hệ thời gian rõ ràng.',
          'Sau after có thể là một mệnh đề, hoặc being + quá khứ phân từ. Trong cách thứ hai, đối tượng được xử lý cũng phải là chủ ngữ mệnh đề chính.',
        ],
        example: 'After being washed, the bottles are shredded into small pieces.',
        tip: 'Sau khi nối câu, đọc lại theo mũi tên để chắc rằng bạn chưa đảo thứ tự hai bước.',
        tasks: [
          task(
            'Dùng after being để nối bước rửa và cắt nhỏ chai.',
            'After being washed, the bottles are shredded.',
            'Being washed cho thấy chai được rửa trước khi cắt nhỏ.',
            'after being',
            'washed|cleaned',
            'shredded|cut|chopped',
            'bottles',
          ),
          task(
            'Dùng finally để mô tả nhựa nóng chảy được tạo khuôn thành chai mới.',
            'Finally, the melted plastic is moulded into new bottles.',
            'Moulded into giới thiệu sản phẩm mới. Molded là cách viết Anh Mỹ.',
            'finally',
            'melted|molten',
            'moulded|molded|shaped|formed|turned',
            'new bottles',
          ),
        ],
      },
    ],
  },
  {
    title: 'Map',
    subtitle: 'Bản đồ',
    chart: 'map',
    lessons: [
      {
        title: 'Định hướng và chọn thì',
        steps: [
          'Kiểm tra mũi tên Bắc và mốc thời gian. Cả hai bản đồ đều ở quá khứ. Đường chính chia thị trấn thành hai nửa, dòng sông giúp bạn định hướng ở phía nam.',
          'Dùng “in the north of the town” cho một vị trí bên trong thị trấn. “North of the road” cho biết vị trí tương đối với con đường.',
        ],
        example: 'In 2000, farmland occupied the north-western part of the town.',
        tip: 'Nếu bản đồ thứ hai là phương án tương lai, có thể dùng “is planned” hoặc “will be built” tùy đề.',
        tasks: [
          task(
            'Nêu vị trí trường học so với đường chính năm 2000. Dùng north và ghi năm.',
            'In 2000, the school was north of the main road.',
            'Dùng north of khi lấy con đường làm mốc tham chiếu.',
            'school',
            'north|northeast|northern',
            'road|street',
          ),
          task(
            'Nêu vị trí sông trong thị trấn bằng một câu có south hoặc southern.',
            'The river ran along the southern edge of the town.',
            'Along chỉ đường chạy dọc một ranh giới.',
            'river',
            'south|southern',
          ),
        ],
      },
      {
        title: 'Diễn tả thay thế và xây dựng',
        steps: [
          'So sánh từng khu vực ở cùng vị trí. Phía tây bắc, đất nông nghiệp nhường chỗ cho nhà ở. Phía đông nam, bãi đỗ xe thay thế khu chợ.',
          'Dùng A was replaced by B nếu A biến mất và B xuất hiện. Với dạng chủ động, đảo hai danh từ thành B replaced A.',
        ],
        example: 'By 2020, a residential area had replaced the farmland in the north-west.',
        tip: 'Phân biệt replace (thay thế) với renovate (cải tạo công trình cũ).',
        tasks: [
          task(
            'Viết câu bị động với replaced by để mô tả thay đổi ở khu đất nông nghiệp.',
            'The farmland was replaced by housing.',
            'Farmland là đối tượng cũ nên đứng trước was replaced by.',
            'farmland|agricultural land|fields',
            'replaced by',
            'housing|houses|homes|residential area',
          ),
          task(
            'Dùng câu chủ động với replaced để mô tả vị trí khu chợ cũ.',
            'A car park replaced the market.',
            'Bãi đỗ xe là đối tượng mới nên làm chủ ngữ của replaced.',
            'car park|parking lot|parking area',
            'replaced',
            'market',
          ),
        ],
      },
      {
        title: 'Tổ chức đoạn theo vị trí',
        steps: [
          'Dùng đường chính làm ranh giới. Ở phía bắc, đối chiếu đất nông nghiệp với khu dân cư rồi nhắc đến trường học. Ở phía nam, tả sự thay đổi của chợ và vị trí công viên.',
          'Overview có thể khái quát rằng thị trấn phát triển thêm nhà ở và hạ tầng trong khi bố cục đường và sông vẫn như cũ. Chọn mốc ít thay đổi để người đọc dễ theo dõi.',
        ],
        example:
          'South of the main road, the market gave way to a car park, while the park remained unchanged.',
        tip: 'Dùng remained in the same location nếu bạn chỉ chắc chắn về vị trí của công trình.',
        tasks: [
          task(
            'Nêu hai công trình giữ nguyên vị trí là trường học và công viên bằng một câu.',
            'The school and the park remained in the same locations.',
            'Chủ ngữ ghép số nhiều. Có thể dùng stayed hoặc remained.',
            'school',
            'park',
            'same|unchanged|original|moved|retained',
          ),
          task(
            'Viết Overview nêu sự xuất hiện của nhà ở và bãi đỗ xe.',
            'Overall, the town gained new housing and a car park.',
            'Chọn hai sự thay đổi lớn. Hạn chế suy đoán về nguyên nhân hay quy mô dân số.',
            'overall',
            'housing|homes|houses|residential area',
            'car park|parking lot|parking area',
          ),
        ],
      },
    ],
  },
  {
    title: 'Luyện đề tổng hợp',
    subtitle: 'Viết bài hoàn chỉnh trong 20 phút',
    chart: 'line',
    lessons: [
      report(
        'Đề 1 · Giao thông công cộng',
        'line',
        'The line graph shows the number of passengers who travelled by bus and train in a city between 2016 and 2022.',
        `The line graph compares the numbers of passengers using two forms of public transport in a city from 2016 to 2022. Figures are given in millions.

Overall, rail travel became increasingly popular, while the number of people taking the bus declined. Although buses initially carried far more passengers, trains had become the more widely used mode of transport by the end of the period.

In 2016, the number of bus passengers stood at 60 million, three times the corresponding figure for trains. Over the following two years, bus use fell to 50 million. In contrast, the number of rail passengers rose to 35 million, narrowing the gap to just 15 million.

The most striking change occurred between 2018 and 2020, when rail passenger numbers jumped to 60 million. At that point, the figure for buses was only 45 million. By 2022, trains carried 70 million passengers, compared with 40 million for buses, a difference of 30 million.`,
        'Bài mẫu tách hai giai đoạn theo thời điểm đổi vị trí dẫn đầu. Số liệu đầu kỳ minh họa khoảng cách, còn số cuối kỳ xác nhận thứ hạng mới.',
        'train|rail|trains|railway',
        'bus|buses',
        'million',
        'rose|increased|climbed|rise|grew|growth',
        'decreased|declined|fell|drop|decline|dropped',
      ),
      report(
        'Đề 2 · Ngân sách gia đình',
        'pie',
        'The pie charts show how a household divided its budget among four categories in 2010 and 2020.',
        `The two pie charts compare the proportions of a household budget allocated to housing, food, transport and other expenses in 2010 and 2020.

Overall, housing took up the largest share of the budget in both years, despite a slight reduction in its proportion. Transport was the only category to gain a larger share, overtaking food to become the second largest item in 2020.

In 2010, the household devoted 40% of its budget to housing and a further 25% to food. Together, these two categories represented nearly two thirds of all expenditure. By 2020, the share of each had fallen by five percentage points, to 35% and 20% respectively.

Transport, in contrast, accounted for just 15% of the budget at the start of the period, making it the smallest category. Its share then rose to a quarter in 2020. The proportion spent on other items remained stable at 20%, matching the figure for food in the second year.`,
        'Đoạn ba nhóm hai khoản cùng giảm. Đoạn cuối đối chiếu khoản tăng với khoản ổn định. Bài viết chỉ kết luận về tỷ trọng.',
        'housing|rent|accommodation',
        'food',
        'transport|transportation|travel',
        'other|miscellaneous',
        '2010',
        '2020',
      ),
      report(
        'Đề 3 · Quy hoạch thị trấn',
        'map',
        'The maps show the changes in the town of Riverside between 2000 and 2020.',
        `The maps illustrate how the layout of Riverside changed over a period of twenty years, from 2000 to 2020.

Overall, the town acquired a residential area and a new car park. Despite these developments, the main road and the river retained their original positions, as did the school and the park.

In 2000, the main road ran from west to east through the middle of Riverside. To the north of this road, the western part of the town consisted of farmland, while a school occupied the eastern section. By 2020, the farmland had been replaced by housing. The school, however, remained in the north-east corner of the town.

South of the road, there was a park in the west and a market to the east of it. Over the following two decades, the market was removed to make way for a car park. The park was still in the same location in 2020, and the river continued to run along the southern boundary of the town.`,
        'Bài mẫu chọn đường làm mốc, mô tả lần lượt phía bắc và phía nam, kết hợp thay đổi với địa điểm giữ nguyên.',
        '2000',
        '2020',
        'farmland|fields|agricultural land',
        'housing|homes|houses|residential area',
        'market',
        'car park|parking lot|parking area',
        'school',
        'river',
      ),
    ],
  },
]

function report(
  title: string,
  chart: Chart,
  subject: string,
  answer: string,
  why: string,
  ...concepts: string[]
): Lesson {
  return {
    title,
    chart,
    steps: [
      'Dành 3 phút đọc đề và ghi lại hai đặc điểm chính. Chọn cách chia thân bài phù hợp với hình, rồi dành khoảng 15 phút viết bằng tiếng Anh.',
      'Dành 2 phút cuối kiểm tra Overview, thứ tự các con số, thì của động từ và độ dài bài. Bạn có thể mở đồng hồ khi bắt đầu viết.',
    ],
    example: subject,
    tip: 'Bài viết cần ít nhất 150 từ. Khi nộp bài, bạn có thể đối chiếu từng đoạn với bài mẫu và chỉnh sửa.',
    tasks: [
      {
        prompt:
          subject +
          ' Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
        report: true,
        answer,
        why,
        concepts,
      },
    ],
  }
}

export const chapters = [
  ...openingChapters,
  ...bodyChapters.map((chapter, i) =>
    i === 0 ? { ...chapter, lessons: [...dynamicStart, ...chapter.lessons] } : chapter,
  ),
  ...staticChapters,
]

// Each former topic contributes a theory/practice pair inside the relevant book lesson.
// Keep the previous IDs only for stored answers, shared links and Google Sheets.
const combinedTitles: Record<string, string> = {
  '2-5': 'Luyện viết mở bài cho một và hai biểu đồ',
  '6-3': 'Luyện viết tổng hợp · Biểu đồ động',
  '7-4': 'So sánh giá cà phê và các nhóm cột',
  '8-4': 'Liên kết số liệu trong bảng và biểu đồ kết hợp',
  '9-1': 'Tỷ lệ, phân số và đối tượng so sánh',
  '9-4': 'Luyện viết tổng hợp · Bảng, biểu đồ và bản đồ',
}
const placement: Record<string, string[]> = {
  '2-2': ['16-2'], // Transform sentences into the passive
  '2-3': ['10-1'], // Identify the four pieces of data in the prompt
  '2-5': ['15-1'], // Introduce graphs with two units
  '3-1': ['10-2'],
  '3-3': ['12-1'],
  '3-4': ['13-1'],
  '3-5': ['14-1', '14-2'],
  '3-6': ['16-1', '17-1'],
  '3-7': ['15-2'],
  '4-1': ['11-1'],
  '4-2': ['11-2'],
  '5-3': ['17-2'], // Changes on a map and the correct tense
  '6-1': ['10-3'],
  '6-2': ['11-3'],
  '6-3': ['18-1'], // Full line graph report
  '7-2': ['12-2'],
  '7-4': ['12-3'],
  '8-3': ['16-3'], // Sequencing process stages
  '8-4': ['14-3', '15-3'],
  '9-1': ['13-2'],
  '9-3': ['13-3', '18-2'], // Pie charts and household budgets
  '9-4': ['17-3', '18-3'], // Grouping features and a full map report
}
const sourceTopics = new Map(
  supplemental.flatMap((ch, i) =>
    ch.lessons.map((item, j) => {
      const sourceId = i + 10 + '-' + (j + 1)
      return [sourceId, { ...item, chart: item.chart ?? ch.chart, sourceId }] as const
    }),
  ),
)

export const twoDigits = (n: number) => String(n).padStart(2, '0')
export const lessons = chapters
  .flatMap((chapter, chapterIndex) =>
    // Keep existing progress IDs while placing the antonyms exercise before exercise 3.
    (chapterIndex === 6 ? [0, 2, 1, 3] : chapter.lessons.map((_, i) => i)).map(
      (sourceIndex, index) => {
        const lesson = chapter.lessons[sourceIndex]
        const id = `${chapterIndex + 1}-${sourceIndex + 1}`
        const tasks = lesson.tasks.slice()
        const topics = (placement[id] ?? []).map((key, i) => {
          const source = sourceTopics.get(key)!
          const topic = {
            ...source,
            lessonId: id,
            offset: tasks.length,
            tab: sections[id].length + i * 2,
          }
          tasks.push(...source.tasks)
          return topic
        })
        const workshop = workshops[id]
        const start = tasks.length
        const added = [...workshop.practice, ...workshop.homework]
        tasks.push(...added)
        return {
          ...lesson,
          workshop,
          start,
          plots: [
            ...new Set([
              ...(lesson.plots ?? []),
              ...added.flatMap((t) => (t.plot ? [t.plot] : [])),
            ]),
          ],
          title: combinedTitles[id] ?? lesson.title,
          id,
          topics,
          tasks,
          bookQuestions: lesson.tasks.length,
          index,
          chapterIndex,
          chapter,
          chart: lesson.chart ?? chapter.chart,
        }
      },
    ),
  )
  .map((lesson, order) => {
    // Number the full teaching sequence once. Filtering and class plans must not renumber lessons.
    const lessonLabel = 'Lesson ' + twoDigits(order + 1)
    return {
      ...lesson,
      lessonNumber: order + 1,
      lessonLabel,
      numberedTitle: lessonLabel + ' · ' + lesson.title,
    }
  })
export type CourseLesson = Omit<(typeof lessons)[number], 'chart' | 'chapter'> & {
  chart?: Chart
  chapter: Pick<Chapter, 'title' | 'subtitle'>
  grammar?: import('./grammar/schema.ts').Placement
  essayGuides?: [import('./book/guides.ts').Guide, import('./book/guides.ts').Guide]
}
export function lessonRange(group: CourseLesson[]) {
  if (!group.length) return ''
  if (group.length === 1) return group[0].lessonLabel
  return group[0].lessonLabel + '–' + twoDigits(group.at(-1)!.lessonNumber)
}
export const taskCount = lessons.reduce((sum, lesson) => sum + lesson.tasks.length, 0)

export const integratedTopics = new Map(
  lessons.flatMap((l) => l.topics.map((t) => [t.sourceId, t] as const)),
)
const lessonTopics = new Map(lessons.map((l) => [l.id, l.topics]))
export function topicForQuestion(id: string, i: number) {
  return lessonTopics.get(id)?.find((t) => i >= t.offset && i < t.offset + t.tasks.length)
}
export function answerKey(id: string, index: number) {
  const t = topicForQuestion(id, index)
  return t ? t.sourceId + '-' + (index - t.offset) : id + '-' + index
}
export function readingKey(id: string, tab: number) {
  const t = lessonTopics.get(id)?.find((t) => t.tab === tab)
  return t ? t.sourceId + '-0' : id + '-' + tab
}

const bookLimits = new Map(lessons.map((l) => [l.id, l.bookQuestions]))
export function isBookQuestion(id: string, index: number) {
  return index < (bookLimits.get(id) ?? 0)
}
