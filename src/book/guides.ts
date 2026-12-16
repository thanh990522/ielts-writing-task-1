import type { CourseLesson } from '../course.ts'
// Each entry follows the stable lesson and tab order. Links use zero-based theory tabs.
export type TopicNode = [title: string, value: string, related?: string]
export type Guide = {
  advanced?: boolean
  title: string
  rule: string
  points: TopicNode[]
  example: string
  charts?: string[]
  diagram?: 'map' | 'types' | 'bands' | 'trends'
}
const guides: Record<string, Guide> = {
  '1-1/0': {
    title: 'Từ đề bài đến bài viết',
    rule: 'Introduction + Overview + 2 đoạn Body',
    example: 'Chọn ý từ biểu đồ. Dùng số liệu để minh họa, tránh suy đoán nguyên nhân.',
    points: [
      ['Đọc đề', 'Dạng hình, đơn vị, thời gian', '1-1/1'],
      ['Chọn ý', 'Hai điểm nổi bật cho Overview', '3-1/1'],
      ['Viết chi tiết', 'Nhóm xu hướng và so sánh', '4-1/0'],
      ['Kiểm tra', 'Rà lại bốn tiêu chí', '1-2/0'],
    ],
    diagram: 'map',
  },
  '1-1/1': {
    title: 'Nhận diện 6 dạng đề',
    rule: 'Ít nhất 150 từ · Khoảng 20 phút',
    example: 'Đọc tên hình, trục và chú giải trước khi chọn cách mô tả.',
    points: [
      ['Có các mốc riêng', 'Tìm xu hướng qua từng mốc'],
      ['Cùng thời điểm', 'So sánh các nhóm'],
      ['Có thay đổi về vị trí', 'Mô tả bản đồ'],
    ],
    diagram: 'types',
  },
  '1-1/3': {
    title: 'Dàn bài 4 đoạn',
    rule: '1 mở bài + 1 khái quát + 2 thân bài',
    example: 'Dành số liệu cụ thể cho phần thân bài. Không cần kết luận riêng hay nêu quan điểm.',
    points: [
      ['Introduction', 'Đề bài cho biết điều gì?', '1-3/0'],
      ['Overview', 'Điểm nổi bật nhất là gì?', '3-2/0'],
      ['Body 1', 'Nhóm số liệu thứ nhất', '6-1/0'],
      ['Body 2', 'Nhóm còn lại và đối chiếu', '9-2/0'],
    ],
    diagram: 'map',
  },
  '1-2/0': {
    title: 'Bốn tiêu chí của bài viết',
    rule: 'TA + CC + LR + GRA · Mỗi tiêu chí 25%',
    example: 'Tự rà soát từ nội dung đến cách diễn đạt. Kiểm tra từng nhận định với hình gốc.',
    points: [
      ['Task Achievement', 'Đủ ý chính, số liệu chính xác'],
      ['Coherence & Cohesion', 'Chia đoạn, kết nối ý hợp lý'],
      ['Lexical Resource', 'Dùng đúng từ và cụm từ'],
      ['Grammar', 'Đa dạng và đúng cấu trúc'],
    ],
  },
  '1-2/1': {
    title: 'Đọc mô tả band theo tiêu chí',
    rule: 'Đối chiếu từng tiêu chí ở hai band liền kề',
    example: '',
    points: [['Band 6–9', 'Đối chiếu bốn tiêu chí']],
    diagram: 'bands',
  },
  '1-3/0': {
    title: 'Diễn giải đề trong một câu',
    rule: 'The bar chart + compares + đại lượng + các nhóm',
    example:
      'The bar chart compares weekly leisure time for men and women by employment status in 1998–99.',
    points: [
      ['Dạng biểu đồ', 'The chart → The bar chart'],
      ['Thông tin đo', 'how much leisure time → weekly leisure time'],
      ['Phạm vi', 'Giữ giới tính, việc làm và thời gian'],
    ],
    charts: ['leisure'],
  },
  '1-3/1': {
    title: 'Ba phần của câu mở bài',
    rule: 'The chart + shows / illustrates + cụm danh từ',
    example:
      'The bar charts show the proportion of people who owned a computer between 2002 and 2010.',
    points: [
      ['Chủ ngữ', 'The graph / The charts'],
      ['Động từ', 'shows / show · illustrates / illustrate'],
      ['Nội dung', 'Chỉ số, đối tượng và thời gian'],
    ],
  },
  '1-4/0': {
    title: 'Chọn từ theo đơn vị đo',
    rule: 'the number of + danh từ đếm được số nhiều',
    example: 'The number of visitors rose, while the amount of time they spent there fell.',
    points: [
      ['Số lượng', 'the number of visitors'],
      ['Lượng không đếm được', 'the amount of water'],
      ['Tỷ lệ trong một tập hợp', 'the proportion of adults'],
    ],
  },
  '1-4/1': {
    title: 'Giới thiệu hay so sánh?',
    rule: 'compare + A and B + in terms of + tiêu chí',
    example: 'The chart compares the UK and France in terms of spending on consumer goods.',
    points: [
      ['Giới thiệu', 'give information about + chủ đề'],
      ['So sánh', 'compare + các đối tượng'],
      ['Thay một chỉ số đã nêu', 'the figure for France'],
    ],
    charts: ['goods'],
  },
  '2-1/0': {
    title: 'Chọn how many hay how much?',
    rule: 'how many / how much + danh từ + động từ',
    example: 'The graph shows how many people visited Australia between 2000 and 2008.',
    points: [
      ['Đếm từng người, vật', 'how many people'],
      ['Đo một lượng', 'how much coffee'],
      ['Viết mệnh đề', 'Giữ trật tự câu kể'],
    ],
  },
  '2-1/2': {
    title: 'Dùng mệnh đề sau how',
    rule: 'shows + how much + danh từ + was / is + V3',
    example: 'The graph shows how much coffee was produced in Kenya between 1999 and 2006.',
    points: [
      ['Chủ động', 'how many people visited Australia'],
      ['Bị động', 'how much coffee was produced'],
      ['Kiểm tra', 'people were · coffee was'],
    ],
  },
  '2-2/0': {
    title: 'Một ý, hai cấu trúc',
    rule: 'how many cars were sold ↔ the number of cars sold',
    example: 'The charts show the number of DVDs sold in the UK and the USA.',
    points: [
      ['Mệnh đề', 'how many DVDs were sold'],
      ['Cụm danh từ', 'the number of DVDs sold'],
      ['Đổi với danh từ khối', 'how much → the amount of'],
    ],
  },
  '2-2/2': {
    title: 'Từ đồng nghĩa theo ngữ cảnh',
    rule: 'spending on + mặt hàng ↔ expenditure on + mặt hàng',
    example:
      'The table compares expenditure on three categories of goods and services in five countries.',
    points: [
      ['Chi tiêu', 'spending → expenditure'],
      ['Phần trong tổng số', 'share → proportion'],
      ['Thay đổi', 'change → rise hoặc fall nếu rõ hướng'],
    ],
  },
  '2-3/0': {
    title: 'Phân biệt mốc và khoảng',
    rule: 'from A to B ↔ between A and B',
    example: 'The graph shows changes in car ownership in Britain from 1971 to 2007.',
    points: [
      ['Một mốc', 'in 1971'],
      ['Hai năm riêng', 'in 1971 and 2007'],
      ['Cả giai đoạn', 'between 1971 and 2007'],
    ],
    charts: ['cars'],
  },
  '2-3/1': {
    title: 'Năm mảnh ghép của mở bài',
    rule: 'Dạng hình + động từ + đại lượng + địa điểm + thời gian',
    example:
      'The pie charts compare the shares of online sales by retail sector in Canada in 2005 and 2010.',
    points: [
      ['Chủ ngữ và động từ', 'The pie charts compare'],
      ['So sánh điều gì?', 'shares of online sales by sector'],
      ['Ở đâu, khi nào?', 'in Canada in 2005 and 2010'],
    ],
    charts: ['online'],
  },
  '2-4/0': {
    title: 'Từ sở hữu xe đến tỷ lệ hộ gia đình',
    rule: 'the proportion of + households + with access to a car',
    example:
      'The graph shows the proportions of British households with access to different numbers of cars between 1971 and 2007.',
    points: [
      ['Đối tượng', 'British households'],
      ['Đơn vị', 'Tỷ lệ hộ, tính bằng %'],
      ['Nhóm', 'Không xe, một xe, hai xe, từ ba xe'],
    ],
    charts: ['cars'],
  },
  '2-5/0': {
    title: 'Tự kiểm tra câu mở bài',
    rule: 'Dạng hình + động từ + nội dung + phạm vi',
    example:
      'The line graph compares acid rain emissions from four sectors in the UK between 1990 and 2007.',
    points: [
      ['Xác định', 'Đề cho hình gì, đo đại lượng nào?'],
      ['Diễn giải', 'Thay cấu trúc hoặc cụm từ'],
      ['Đối chiếu', 'Giữ nguyên đơn vị, địa điểm và thời gian'],
    ],
    charts: ['acid'],
  },
  '3-1/0': {
    title: 'Chọn hướng viết Overview',
    rule: 'Overall, + đặc điểm chính 1 + đặc điểm chính 2',
    example:
      'Ưu tiên điều người đọc nhận ra khi nhìn toàn bộ hình. Để số liệu chi tiết cho thân bài.',
    points: [
      ['Có nhiều mốc', 'Đọc chiều và mức thay đổi', '3-3/0'],
      ['Một thời điểm', 'So sánh nhóm lớn và nhỏ', '3-2/2'],
      ['Quy trình', 'Đếm bước, tìm đầu và cuối', '3-6/0'],
      ['Bản đồ', 'Tìm thay đổi về không gian', '3-6/2'],
    ],
    diagram: 'map',
  },
  '3-1/1': {
    title: 'Overview trả lời câu hỏi gì?',
    rule: 'Overall, + nhận xét chung. + Điểm nổi bật thứ hai.',
    example:
      'Overall, the share of older people rises in all three countries. Japan is expected to see the sharpest increase.',
    points: [
      ['Vị trí', 'Thường ngay sau mở bài'],
      ['Nội dung', 'Hai hoặc ba ý lớn'],
      ['Độ dài', 'Thường hai câu ngắn là đủ'],
    ],
    charts: ['elderly'],
  },
  '3-1/2': {
    title: 'Từ chi tiết đến bức tranh chung',
    rule: 'Gom nhóm + chọn xu hướng hoặc khác biệt chính',
    example:
      'Overall, the UK spent more than France in total, and cars attracted the most spending in both countries.',
    points: [
      ['Liệt kê', 'Từng cột rời rạc khó cho thấy xu hướng'],
      ['Chọn ý', 'Tìm nhóm đứng đầu hoặc khác biệt lớn'],
      ['Tổng hợp', 'Nêu điểm chung và một tương phản'],
    ],
    charts: ['goods'],
  },
  '3-1/3': {
    title: 'Động hay tĩnh?',
    rule: 'Nhiều mốc → xu hướng · Một mốc → so sánh',
    example:
      'Xem trục và chú giải. Cùng một dạng biểu đồ cột có thể cho thấy xu hướng hoặc thứ hạng.',
    points: [
      ['Nhìn thời gian', 'Các mốc có nối tiếp nhau không?'],
      ['Biểu đồ động', 'Dân số già qua từng thập kỷ'],
      ['Biểu đồ tĩnh', 'Chi tiêu hai nước trong một năm'],
    ],
    charts: ['elderly', 'goods'],
  },
  '3-2/0': {
    title: 'Ba câu hỏi cho biểu đồ động',
    rule: 'Điểm đầu → hướng biến động → vị trí cuối',
    example: 'Overall, all three figures rose, with Canada recording the largest increase.',
    points: [
      ['Hướng đi', 'Tăng, giảm hay gần như không đổi?'],
      ['Mức độ', 'Nhóm nào thay đổi mạnh nhất?'],
      ['Thứ hạng', 'Có nhóm nào vượt nhóm khác?'],
    ],
    charts: ['internet'],
  },
  '3-2/2': {
    title: 'Ba câu hỏi cho biểu đồ tĩnh',
    rule: 'Cực trị + điểm chung / ngoại lệ',
    example:
      'Cars ranked first in both countries, whereas spending on cameras differed considerably.',
    points: [
      ['Cực trị', 'Cao nhất và thấp nhất ở đâu?'],
      ['Khoảng cách', 'Hai nhóm chênh lệch nhiều nhất ở đâu?'],
      ['Ngoại lệ', 'Mặt hàng nào có thứ hạng đảo chiều?'],
    ],
    charts: ['goods'],
  },
  '3-2/5': {
    title: 'Kiểm tra ba điểm trước khi viết',
    rule: 'Overall, + nhận định khách quan + ý so sánh',
    example: 'Overall, cars accounted for the highest expenditure in both countries.',
    points: [
      ['Rút gọn', 'Chọn hai đến ba ý khái quát'],
      ['Tách chi tiết', 'Để con số minh họa cho thân bài'],
      ['Khách quan', 'Bỏ I think và We can see'],
    ],
  },
  '3-2/6': {
    title: 'Ba cách mở đầu đoạn khái quát',
    rule: 'It is clear that + chủ ngữ + động từ',
    example: 'It is clear that car ownership increased over the period.',
    points: [
      ['Trực tiếp', 'Overall, …'],
      ['Nhấn mạnh', 'It is clear that …'],
      ['Dẫn từ biểu đồ', 'As the graph shows, …'],
    ],
  },
  '3-3/0': {
    title: 'Đọc hướng của từng đường',
    rule: 'Overall, + xu hướng chung, while + xu hướng đối lập',
    example:
      'Overall, the share of households without a car fell, while the proportion with two cars rose.',
    points: [
      ['Tăng', 'Hộ có hai xe hoặc nhiều hơn'],
      ['Giảm', 'Hộ không có xe'],
      ['Ít thay đổi', 'Hộ có một xe'],
    ],
    charts: ['cars'],
  },
  '3-3/2': {
    title: 'Biểu đồ cột có kể chuyện theo thời gian?',
    rule: 'Đọc chú giải trước khi chọn động từ',
    example:
      'Dùng rose hoặc fell khi dữ liệu thay đổi theo thời gian. Dùng higher than khi so sánh hai nhóm cùng thời điểm.',
    points: [
      ['Năm liên tiếp', 'Đọc xu hướng từng nhóm'],
      ['Một năm', 'Xếp hạng và tìm khoảng cách'],
      ['Cột màu', 'Kiểm tra mỗi màu đại diện cho ai'],
    ],
    charts: ['divorce', 'goods'],
  },
  '3-3/3': {
    title: 'Tìm thời điểm đảo chiều',
    rule: 'By + mốc quá khứ, A + had overtaken + B',
    example:
      'By the end of the period, Finland had overtaken Sweden despite starting with a lower divorce rate.',
    points: [
      ['Đầu kỳ', 'Thụy Điển cao hơn Phần Lan'],
      ['Cuối kỳ', 'Phần Lan đứng trên Thụy Điển'],
      ['Toàn kỳ', 'Một bên giảm, một bên tăng'],
    ],
    charts: ['divorce'],
  },
  '3-4/0': {
    title: 'Hai cách đọc biểu đồ tròn',
    rule: 'A · So sánh tỷ trọng     B · Theo dõi thay đổi',
    example: 'Oil remained the largest source of energy, although its share fell over the decade.',
    points: [
      ['Trong từng hình', 'Phần nào lớn nhất và nhỏ nhất?'],
      ['Giữa các hình', 'Phần nào tăng, giảm hoặc giữ nguyên?'],
      ['Kết hợp', 'Nhóm đứng đầu có mất vị trí không?'],
    ],
    charts: ['energy'],
  },
  '3-4/2': {
    title: 'Phân biệt tỷ trọng và thay đổi',
    rule: 'Mức chênh lệch = tỷ trọng sau − tỷ trọng trước',
    example: 'The share of oil fell by nine percentage points, from 42% to 33%.',
    points: [
      ['Mốc đầu', 'Dầu chiếm 42%'],
      ['Mốc cuối', 'Dầu còn 33%'],
      ['Hiệu số', 'Giảm 9 điểm phần trăm'],
    ],
    charts: ['energy'],
  },
  '3-5/0': {
    title: 'Đọc bảng theo nhóm',
    rule: 'Nhóm cùng đặc điểm + đối chiếu nhóm còn lại',
    example:
      'Overall, the three older networks have longer routes and carry more passengers than the newer systems.',
    points: [
      ['Chọn trục so sánh', 'Năm khai trương'],
      ['Tách nhóm', 'Ba mạng lâu đời và ba mạng mới'],
      ['Đối chiếu', 'Chiều dài và số khách mỗi năm'],
    ],
    charts: ['underground'],
  },
  '3-5/1': {
    title: 'Tìm cực trị theo hàng và cột',
    rule: 'the largest / smallest share of + tổng thể',
    example:
      'In all five countries, the largest share went to food, drinks and tobacco, and the smallest to leisure and education.',
    points: [
      ['Theo hàng', 'Nhóm chi tiêu nào đứng đầu?'],
      ['Theo cột', 'Quốc gia nào chi nhiều nhất?'],
      ['Tổng hợp', 'Xu hướng lặp lại ở cả năm nước'],
    ],
    charts: ['spending'],
  },
  '3-6/0': {
    title: 'Sơ đồ quy trình',
    rule: 'The process begins with + N + and ends with + N',
    example:
      'The process begins with data collection and ends with the broadcast of weather forecasts.',
    points: [
      ['Điểm đầu', 'Thu dữ liệu từ ba nguồn'],
      ['Ở giữa', 'Phân tích và lập dự báo'],
      ['Điểm cuối', 'Truyền tin qua nhiều kênh'],
    ],
    charts: ['weather'],
  },
  '3-6/2': {
    title: 'Bản đồ qua các giai đoạn',
    rule: 'Khu vực + thay đổi nổi bật + vị trí',
    example:
      'Overall, Chorleywood expanded considerably, with new residential areas appearing near major transport routes.',
    points: [
      ['Thời gian', 'Đọc bốn giai đoạn phát triển'],
      ['Vị trí', 'Tìm đường chính và đường sắt'],
      ['Tổng quan', 'Làng mở rộng gần các tuyến giao thông'],
    ],
    charts: ['map'],
  },
  '3-6/4': {
    title: 'Kết nối hai biểu đồ',
    rule: 'Một ý chính cho mỗi hình + liên hệ cùng chủ đề',
    example: 'Commuting was the leading reason for travel, while cost was the most common concern.',
    points: [
      ['Hình 1', 'Đi làm là lý do chính'],
      ['Hình 2', 'Giá cả là mối lo lớn nhất'],
      ['Kết nối', 'Hai góc nhìn về việc đi lại'],
    ],
    charts: ['travelUS'],
  },
  '3-6/6': {
    title: 'Tổng hợp từ ba hình',
    rule: 'Điểm chung của các hình + ngoại lệ nổi bật',
    example:
      'Industrialised countries recorded higher figures on all three measures in both years.',
    points: [
      ['Chung đối tượng', 'Hai nhóm quốc gia'],
      ['Khác đơn vị', 'Số năm, nhân lực và kinh phí'],
      ['Đối chiếu', 'So sánh trong từng hình trước'],
    ],
    charts: ['education'],
  },
  '3-7/0': {
    title: 'Tự kiểm tra đoạn khái quát',
    rule: 'Overall, + xu hướng chính + khác biệt nổi bật',
    example:
      'Both immigration and emigration rose overall, but immigration remained higher throughout.',
    points: [
      ['Chọn đúng cách đọc', 'Xu hướng, thứ hạng, giai đoạn hay vị trí?'],
      ['Chọn hai ý', 'Mỗi ý phải đúng với toàn bộ hình'],
      ['Rà soát', 'Không suy đoán nguyên nhân'],
    ],
    charts: ['migration'],
  },
  '4-1/0': {
    title: 'Từ đường biểu diễn đến câu viết',
    rule: 'Đại lượng + hướng thay đổi + mức độ + mốc thời gian',
    example: 'Một thay đổi có thể viết bằng động từ hoặc cụm danh từ.',
    points: [
      ['Xem hướng', 'Tăng, giảm, ổn định, dao động', '4-1/2'],
      ['Chọn mức độ', 'Nhẹ, đều hay đột ngột?', '4-2/0'],
      ['Đưa số liệu', 'Mốc đầu, mốc cuối và chênh lệch', '5-1/1'],
      ['Chọn thì', 'Quá khứ, hiện tại hay dự báo?', '5-3/0'],
    ],
    diagram: 'map',
  },
  '4-1/1': {
    title: 'Nhận diện dữ liệu động',
    rule: 'Đo cùng một đại lượng + nhiều thời điểm',
    example: 'Internet use increased in all three countries between 1999 and 2009.',
    points: [
      ['Trục thời gian', 'Tìm năm đầu và cuối'],
      ['Đơn vị', 'Tỷ lệ hay số lượng?'],
      ['Chú giải', 'Theo dõi từng chuỗi dữ liệu'],
    ],
    charts: ['internet', 'wildlife'],
  },
  '4-1/2': {
    title: 'Bốn hướng biến động',
    rule: 'Chọn động từ theo hình dáng của đường',
    example: 'rose → levelled off → fluctuated → fell',
    points: [['Từ đầu đến cuối', 'Xét hướng chung trước dao động nhỏ']],
    diagram: 'trends',
  },
  '4-1/3': {
    title: 'Từ điển xu hướng',
    rule: 'Động từ thay đổi ↔ danh từ chỉ sự thay đổi',
    example: 'The figure rose sharply. ↔ There was a sharp rise in the figure.',
    points: [
      ['Tăng', 'rise → rose → a rise'],
      ['Giảm', 'fall → fell → a fall'],
      ['Chững lại', 'level off → levelled off → a plateau'],
      ['Dao động', 'fluctuate → fluctuated → a fluctuation'],
    ],
  },
  '4-1/4': {
    title: 'Mức độ hay tốc độ?',
    rule: 'tính từ + danh từ ↔ động từ + trạng từ',
    example: 'a gradual increase ↔ increased gradually',
    points: [
      ['Mức độ nhỏ', 'slight → slightly'],
      ['Mức độ lớn', 'significant → significantly'],
      ['Tốc độ', 'rapid → rapidly'],
      ['Sự đều đặn', 'steady → steadily'],
    ],
  },
  '4-1/5': {
    title: 'Bổ nghĩa cho động từ',
    rule: 'Chủ ngữ + động từ + trạng từ',
    example: 'The number of commuters travelling by car rose steadily.',
    points: [
      ['Đại lượng', 'The number of commuters'],
      ['Hướng', 'rose'],
      ['Cách thay đổi', 'steadily'],
    ],
    charts: ['commute'],
  },
  '4-1/7': {
    title: 'Khi nào cần thêm trạng từ?',
    rule: 'rise sharply ↔ soar · fall steeply ↔ plummet',
    example: 'Sales soared in June. Tránh lặp mức độ bằng soared dramatically.',
    points: [
      ['Động từ trung tính', 'rise, fall → có thể thêm mức độ'],
      ['Động từ mạnh', 'soar, plunge → đã có sắc thái'],
      ['Tự kiểm tra', 'Từ bổ sung có thêm thông tin không?'],
    ],
  },
  '4-2/0': {
    title: 'Phân loại trạng từ',
    rule: 'Mức độ ≠ tốc độ ≠ tính liên tục',
    example: 'The figure rose slightly in April and then fell rapidly in May.',
    points: [
      ['Biên độ', 'slightly · considerably'],
      ['Tốc độ', 'slowly · rapidly'],
      ['Diễn biến', 'steadily · suddenly'],
    ],
  },
  '4-2/2': {
    title: 'Đặt trạng từ vào câu',
    rule: 'Cụm danh từ + động từ + trạng từ',
    example: 'The price of oil increased significantly.',
    points: [
      ['Chủ ngữ', 'The price of oil'],
      ['Động từ', 'increased'],
      ['Trạng từ', 'significantly'],
    ],
  },
  '4-3/0': {
    title: 'Viết câu từ biểu đồ',
    rule: 'The proportion of + nhóm + rose / fell + trạng từ',
    example:
      'The proportion of people aged 65 and over in Japan fell slightly between 1940 and 1960.',
    points: [
      ['Nhóm', 'Dân số Nhật Bản từ 65 tuổi'],
      ['Hướng', '5% → 3%'],
      ['Mức độ', 'fell slightly'],
    ],
    charts: ['elderly'],
  },
  '4-3/2': {
    title: 'Chuyển sang cụm danh từ',
    rule: 'a / an + tính từ + danh từ + in + đại lượng',
    example: 'There was a slight fall in the proportion of older people in Japan.',
    points: [
      ['Động từ → danh từ', 'fell → a fall'],
      ['Trạng từ → tính từ', 'slightly → slight'],
      ['Cụm hoàn chỉnh', 'a slight fall in the proportion'],
    ],
    charts: ['elderly'],
  },
  '4-4/0': {
    title: 'Đổi động từ thành danh từ',
    rule: 'rose sharply ↔ a sharp rise',
    example: 'The price rose sharply. ↔ There was a sharp rise in the price.',
    points: [
      ['Thay đổi gốc từ', 'rose → a rise · fell → a fall'],
      ['Giữ nguyên gốc', 'dropped → a drop'],
      ['Chú ý mạo từ', 'an increase · a decline · growth'],
    ],
  },
  '4-5/0': {
    title: 'Đổi trạng từ thành tính từ',
    rule: 'động từ + trạng từ ↔ tính từ + danh từ',
    example: 'Sales grew steadily. ↔ Sales showed steady growth.',
    points: [
      ['Bỏ đuôi', 'sharply → sharp'],
      ['Đổi đuôi', 'steadily → steady'],
      ['Thêm e', 'considerably → considerable'],
    ],
  },
  '4-5/2': {
    title: 'Hai cách đặt cụm danh từ',
    rule: 'There was + a change + in X ↔ X saw + a change',
    example: 'There was a gradual rise in oil prices. ↔ Oil prices saw a gradual rise.',
    points: [
      ['Đưa thay đổi lên đầu', 'There was a gradual rise'],
      ['Thêm đại lượng', 'in oil prices'],
      ['Đưa đại lượng lên đầu', 'Oil prices saw a gradual rise'],
    ],
  },
  '4-6/0': {
    title: 'Từ số liệu đến cụm danh từ',
    rule: 'There was + a / an + tính từ + danh từ + in X',
    example: 'There was a gradual rise in the proportion of older Americans between 1940 and 1980.',
    points: [
      ['Xu hướng', 'Tỷ lệ của Mỹ tăng từ 9% lên 15%'],
      ['Mức độ', 'Tăng từ từ trong bốn thập kỷ'],
      ['Cụm từ', 'a gradual rise in the proportion'],
    ],
    charts: ['elderly'],
  },
  '4-7/0': {
    title: 'Hai câu, cùng một xu hướng',
    rule: 'X fell steadily ↔ There was a steady fall in X',
    example: 'Car sales fell steadily. ↔ There was a steady fall in car sales.',
    points: [
      ['Xác định đại lượng', 'Car sales'],
      ['Dùng động từ', 'fell steadily'],
      ['Dùng danh từ', 'a steady fall in car sales'],
    ],
    charts: ['trendA'],
  },
  '4-8/0': {
    title: 'Dao động hay ổn định?',
    rule: 'fluctuate between A and B · remain stable at X',
    example: 'The number of users fluctuated considerably over the period.',
    points: [
      ['Đổi hướng nhiều lần', 'fluctuate · vary'],
      ['Gần như đi ngang', 'remain stable · stay constant'],
      ['Đi ngang sau biến động', 'level off'],
    ],
    charts: ['trendF', 'trendH'],
  },
  '5-1/0': {
    title: 'Mốc và mức thay đổi',
    rule: 'V + by + chênh lệch ↔ N + of + chênh lệch',
    example: 'The figure rose by 20. ↔ There was a rise of 20.',
    points: [
      ['Mốc đầu', 'from 30'],
      ['Mốc cuối', 'to 50'],
      ['Hiệu số', 'by 20 · a rise of 20'],
    ],
  },
  '5-1/1': {
    title: 'Đọc ba con số trên biểu đồ',
    rule: 'from 400 to 180 ↔ a fall of 220',
    example: 'The number of passengers fell by 220 between 8 am and 10 am.',
    points: [
      ['Mốc đầu · from', '400 người lúc 8 giờ'],
      ['Mốc cuối · to', '180 người lúc 10 giờ'],
      ['Mức giảm · by', '400 − 180 = 220 người'],
    ],
    charts: ['london'],
  },
  '5-1/2': {
    title: 'Decline to hay decline by?',
    rule: 'to + giá trị cuối · by + mức chênh lệch',
    example: 'The figure fell to 45%. ↔ It fell by 15 percentage points, from 60% to 45%.',
    points: [
      ['Cùng mốc đầu', 'Tháng 4 ở mức 60%'],
      ['Giảm 15 điểm phần trăm', '60% → 45% · by 15 percentage points'],
      ['Giảm còn 15%', '60% → 15% · to 15%'],
    ],
    charts: ['declineBy', 'declineTo'],
  },
  '5-1/3': {
    title: 'Giới từ chỉ thời gian',
    rule: 'in + mốc · over / during + khoảng · between A and B',
    example: 'Spending rose steadily between 2008 and 2014.',
    points: [
      ['Năm hoặc tháng', 'in 2014 · in May'],
      ['Khoảng thời gian', 'over the six-year period'],
      ['Hai đầu mốc', 'from 2008 to 2014'],
    ],
    charts: ['sportCost'],
  },
  '5-2/0': {
    title: 'Chọn giới từ theo câu hỏi',
    rule: 'at + mức · to + đích · by / of + chênh lệch',
    example: 'The figure stood at 30, rose to 50 and then fell by 10.',
    points: [
      ['Đang ở mức nào?', 'stood at 30'],
      ['Đã đạt mức nào?', 'rose to 50'],
      ['Thay đổi bao nhiêu?', 'fell by 10 ↔ a fall of 10'],
    ],
  },
  '5-3/0': {
    title: 'Dùng thì theo mốc dữ liệu',
    rule: 'Quá khứ → hiện tại → dự báo',
    example: 'The proportion in Japan fell at first but is projected to reach 27% by 2040.',
    points: [
      ['Mốc đã qua', 'Quá khứ đơn · fell'],
      ['Không có mốc cụ thể', 'Hiện tại đơn · stands at'],
      ['Dự báo', 'is projected to reach'],
    ],
    charts: ['elderly'],
  },
  '5-3/1': {
    title: 'Kết quả hay diễn biến?',
    rule: 'has / have + V3 ↔ has / have been + V-ing',
    example: 'The price has doubled since 2020. ↔ The price has been rising since 2020.',
    points: [
      ['Kết quả đến hiện tại', 'has doubled'],
      ['Quá trình còn tiếp diễn', 'has been rising'],
      ['Mốc đi kèm', 'since 2020 · for six years'],
    ],
  },
  '5-3/2': {
    title: 'Mốc đã qua và hạn tương lai',
    rule: 'V2 + in + năm cũ · will have + V3 + by + năm tới',
    example: 'By 2040, the figure for Japan will have risen to about 27%.',
    points: [
      ['Quá khứ đơn', 'fell between 1940 and 1960'],
      ['Tương lai hoàn thành', 'will have risen by 2040'],
      ['Ngôn ngữ dự báo', 'is expected to rise'],
    ],
    charts: ['elderly'],
  },
  '5-4/0': {
    title: 'Quá khứ đơn hay hiện tại hoàn thành?',
    rule: 'in 2010 → V2 · since 2010 → has / have + V3',
    example: 'Sales rose in 2010. ↔ Sales have risen since 2010.',
    points: [
      ['Năm đã kết thúc', 'in 2010 · rose'],
      ['Kéo dài đến hiện tại', 'since 2010 · have risen'],
      ['Chủ ngữ số ít', 'The rate has risen'],
    ],
  },
  '6-1/0': {
    title: 'Giải phẫu bài viết về dân số già',
    rule: 'Mở bài + xu hướng chung + quá khứ + dự báo',
    example: 'Japan is projected to see the sharpest increase, reaching about 27% by 2040.',
    points: [
      ['Overview', 'Cả ba tỷ lệ đều tăng về dài hạn'],
      ['Body 1', 'So sánh giai đoạn đầu và giữa'],
      ['Body 2', 'Nhật Bản tăng mạnh ở cuối kỳ'],
    ],
    charts: ['elderly'],
  },
  '6-2/0': {
    title: 'Nhóm đường theo hướng thay đổi',
    rule: 'Mốc đầu + thay đổi đáng kể + mốc cuối',
    example:
      'Emissions from electricity, gas and water supply fell from 3.3 to 0.5 million tonnes.',
    points: [
      ['Nhóm giảm', 'Điện, khí, nước và các ngành khác'],
      ['Ngoại lệ', 'Giao thông tăng rồi trở về mức đầu'],
      ['Chọn minh chứng', 'Nêu hai mốc kèm đơn vị triệu tấn'],
    ],
    charts: ['acid'],
  },
  '6-3/0': {
    title: 'Chọn bằng chứng theo dạng dữ liệu',
    rule: 'Nhận xét + số liệu + đối chiếu',
    example:
      'In 2005, internet use stood at about 70% in both Canada and the USA, compared with 25% in Mexico.',
    points: [
      ['Biểu đồ đường', 'Hai đường gặp nhau ở đâu?'],
      ['Bảng khảo sát', 'Mục nào tăng mạnh hoặc giữ nguyên?'],
      ['Cột tần suất', 'Nhóm dẫn đầu có đổi vị trí không?'],
    ],
    charts: ['internet', 'university', 'fastFood'],
  },
  '7-1/0': {
    title: 'Chọn cấu trúc so sánh',
    rule: 'Đối tượng cùng loại + cùng đơn vị + cùng mốc',
    example: 'Xác định cả hai vế đang đo gì trước khi chọn từ nối.',
    points: [
      ['Xếp hạng', 'Cao hơn và cao nhất', '7-1/2'],
      ['So sánh bằng', 'Bằng, gần bằng hay thấp hơn?', '8-1/0'],
      ['Nối ý', 'Hai mệnh đề hay cụm danh từ?', '8-3/0'],
      ['Tỷ trọng', 'Phần đóng góp trong một tổng', '9-1/0'],
    ],
    diagram: 'map',
  },
  '7-1/1': {
    title: 'Cách đọc biểu đồ tĩnh',
    rule: 'Tìm nhóm dẫn đầu + khoảng cách + ngoại lệ',
    example: 'British spending on cameras was more than twice the figure for France.',
    points: [
      ['Một thời điểm', 'Đối chiếu nhóm cùng năm'],
      ['Nhiều danh mục', 'Tìm lớn nhất và nhỏ nhất'],
      ['So sánh', 'Dùng higher hoặc lower, tránh rose hoặc fell'],
    ],
    charts: ['goods', 'reasons', 'spending'],
  },
  '7-1/2': {
    title: 'So sánh hai nhóm hay cả tập hợp?',
    rule: 'A is higher than B · A is the highest in the group',
    example: 'Coffee is more expensive in the UK than in France. The UK has the highest price.',
    points: [
      ['Hai đối tượng', 'higher than · more expensive than'],
      ['Cả nhóm', 'the highest · the most expensive'],
      ['Đối tượng phù hợp', 'Giá cao · cà phê đắt'],
    ],
    charts: ['coffee'],
  },
  '7-3/0': {
    title: 'Đảo chiều phép so sánh',
    rule: 'A is cheaper than B ↔ B is more expensive than A',
    example: 'Coffee is cheaper in Latvia than in Portugal.',
    points: [
      ['Cặp tính từ', 'cheap ↔ expensive'],
      ['Đổi vị trí', 'A và B đổi chỗ'],
      ['Giữ quan hệ', 'Câu viết lại phải giữ nguyên nghĩa'],
    ],
    charts: ['coffee'],
  },
  '7-2/0': {
    title: 'Ba nhóm tính từ',
    rule: 'short → shorter → the shortest',
    example: 'The UK had the highest price, while Latvia had the lowest.',
    points: [
      ['Ngắn', 'high → higher → highest'],
      ['Dài', 'expensive → more / most expensive'],
      ['Bất quy tắc', 'good → better → best'],
    ],
  },
  '7-4/0': {
    title: 'Xếp hạng giá cà phê',
    rule: 'The price in A + is higher than + that in B',
    example: 'At £2.90, a cup of coffee costs £0.90 more in the UK than in France.',
    points: [
      ['Cao nhất', 'Anh · £2.90'],
      ['Mốc so sánh', 'Pháp · £2.00'],
      ['Chênh lệch', '£2.90 − £2.00 = £0.90'],
    ],
    charts: ['coffee'],
  },
  '8-1/0': {
    title: 'Bằng nhau hay gần bằng?',
    rule: 'similar to · the same as · as + tính từ + as',
    example: 'The figures for the two groups were almost the same.',
    points: [
      ['Gần bằng', 'similar to · almost the same as'],
      ['Bằng nhau', 'the same as'],
      ['So sánh tính chất', 'as high as'],
    ],
  },
  '8-1/1': {
    title: 'Viết lại bằng not as … as',
    rule: 'A is higher than B ↔ B is not as high as A',
    example: 'Coffee in France is not as expensive as coffee in the UK.',
    points: [
      ['Bước 1', 'Đưa nhóm thấp hơn lên trước'],
      ['Bước 2', 'Dùng tính từ nguyên dạng'],
      ['Bước 3', 'Đặt nhóm cao hơn sau as'],
    ],
    charts: ['coffee'],
  },
  '8-2/0': {
    title: 'So sánh hai tỷ trọng',
    rule: 'A was more popular than B + by X percentage points',
    example: 'PE was more popular than science by five percentage points.',
    points: [
      ['Môn dẫn đầu', 'PE · 30%'],
      ['Xếp thứ hai', 'Science · 25%'],
      ['Chênh lệch', '5 điểm phần trăm'],
    ],
    charts: ['subjects'],
  },
  '8-3/0': {
    title: 'Hai nhánh từ nối',
    rule: 'while / whereas + mệnh đề · compared with + cụm danh từ',
    example: 'PE accounted for 30%, whereas science accounted for 25%.',
    points: [
      ['Có chủ ngữ và động từ', 'while · whereas'],
      ['Chỉ có cụm danh từ', 'compared with · as opposed to'],
      ['Cùng một đại lượng', 'So sánh tỷ lệ với tỷ lệ'],
    ],
    charts: ['subjects'],
  },
  '8-3/3': {
    title: 'Một ý, hai cách nối',
    rule: 'A + V, while B + V ↔ A + V, compared with + cụm danh từ',
    example: 'PE accounted for 30%, compared with 25% for science.',
    points: [
      ['Mệnh đề', 'while science accounted for 25%'],
      ['Cụm rút gọn', 'compared with 25% for science'],
      ['Rà lại', 'Đủ chủ ngữ và động từ sau while'],
    ],
  },
  '8-4/0': {
    title: 'Ghép hai vế tương phản',
    rule: 'While + S1 + V1, S2 + V2',
    example: 'While the UK produced more gas than it consumed, the reverse was true in the USA.',
    points: [
      ['Anh', 'Sản xuất nhiều hơn tiêu thụ'],
      ['Mỹ', 'Tiêu thụ nhiều hơn sản xuất'],
      ['Liên kết', 'the reverse was true in …'],
    ],
    charts: ['gas'],
  },
  '8-4/2': {
    title: 'Tương phản trong và giữa hai câu',
    rule: 'In contrast, + mệnh đề · In contrast to + cụm danh từ',
    example:
      'The UK exported more than it imported. By contrast, the USA imported more than it exported.',
    points: [
      ['Một câu', 'whereas · while'],
      ['Hai câu', 'By contrast, … · However, …'],
      ['Cụm danh từ', 'in contrast to · unlike'],
    ],
  },
  '9-1/0': {
    title: 'Phần trăm và tỷ lệ',
    rule: 'con số + per cent · the percentage of + nhóm',
    example: 'The percentage of people who preferred online news was 53% in Brazil.',
    points: [
      ['Có con số', '53 per cent · 53%'],
      ['Tên đại lượng', 'the percentage of people'],
      ['Phân số', 'just over half'],
    ],
    charts: ['news'],
  },
  '9-1/1': {
    title: 'Diễn tả tỷ trọng trong tổng thể',
    rule: 'Thành phần + account for / make up + tỷ lệ + of + tổng',
    example: 'Carbohydrates account for 60% of the healthy diet for sport.',
    points: [
      ['Thành phần', 'Carbohydrates'],
      ['Tỷ trọng', 'account for 60%'],
      ['Tổng thể', 'of the healthy diet for sport'],
    ],
    charts: ['diet'],
  },
  '9-1/2': {
    title: 'Tìm lỗi ở chủ ngữ',
    rule: 'Tên đối tượng ≠ đại lượng được đo',
    example: 'Thử sửa “Hamburgers increased” bằng cách gọi tên đại lượng trên trục tung.',
    points: [
      ['Đối tượng', 'Hamburgers hoặc phương tiện đi lại'],
      ['Đơn vị', 'Số lần ăn mỗi năm hoặc tỷ lệ người dùng'],
      ['Câu hỏi', 'Điều gì thực sự tăng hoặc giảm?'],
    ],
    charts: ['australia', 'travel'],
  },
  '9-1/3': {
    title: 'Gọi đúng đại lượng',
    rule: 'the number of times + S + V · the proportion of + nhóm',
    example: 'The number of times teenagers ate hamburgers rose from 10 to 100 per year.',
    points: [
      ['Tần suất', 'the number of times …'],
      ['Lượng tiêu thụ', 'the consumption of …'],
      ['Tỷ lệ sử dụng', 'the proportion of people using …'],
    ],
    charts: ['australia', 'travel'],
  },
  '9-2/0': {
    title: 'Đọc bài mẫu qua ba cặp so sánh',
    rule: 'Nhận xét + số liệu A + số liệu B',
    example: 'Online news was more popular in Brazil than in the UK, at 53% and 35% respectively.',
    points: [
      ['Online', 'Brazil cao hơn Anh · 53% và 35%'],
      ['TV', 'Hai nước khá gần nhau · 38% và 41%'],
      ['Báo in và radio', 'Tỷ lệ ở Anh cao hơn'],
    ],
    charts: ['news'],
  },
  '9-3/0': {
    title: 'Lập hai nhóm chi tiết',
    rule: 'So sánh cực trị + làm rõ bằng số liệu',
    example: 'Italy allocated the highest share to clothing and footwear, at 9%.',
    points: [
      ['Tìm tổng thể', 'Ngân sách hoặc khẩu phần'],
      ['Tìm điểm cực trị', 'Thành phần nào chiếm tỷ lệ lớn nhất?'],
      ['Đối chiếu', 'So sánh các nhóm còn lại'],
    ],
    charts: ['spending', 'diet'],
  },
  '9-4/0': {
    title: 'Một chiến lược cho ba dạng đề',
    rule: 'Nhóm nổi bật + so sánh trực tiếp + số liệu chọn lọc',
    example:
      'Single parents had the highest poverty rate, at 21%, compared with 4% for older couples.',
    points: [
      ['Bảng', 'So sánh tỷ lệ giữa các loại hộ'],
      ['Biểu đồ cột', 'So mức chi cùng mặt hàng'],
      ['Cột chồng', 'Đọc tổng trước rồi so từng thành phần'],
    ],
    charts: ['poverty', 'goods', 'medals'],
  },
}
const extra: Record<string, Pick<Guide, 'rule' | 'points'>> = {
  '10-1': {
    rule: 'Dạng hình + đại lượng + nhóm + thời gian',
    points: [
      ['Biểu đồ đường', 'Tỷ lệ hộ có Internet'],
      ['Hai nhóm', 'Thành thị và nông thôn'],
      ['Mốc', '2010 đến 2020'],
    ],
  },
  '10-2': {
    rule: 'Overall, + xu hướng chung + although + điểm khác biệt',
    points: [
      ['Giống nhau', 'Cả hai tỷ lệ đều tăng'],
      ['Khác nhau', 'Thành thị luôn cao hơn'],
      ['Khoảng cách', 'Thu hẹp từ 30 còn 10 điểm'],
    ],
  },
  '10-3': {
    rule: 'Mức tăng = số cuối − số đầu',
    points: [
      ['Thành thị', '90 − 60 = 30 điểm'],
      ['Nông thôn', '80 − 30 = 50 điểm'],
      ['Rà soát', 'Dùng percentage points'],
    ],
  },
  '11-1': {
    rule: 'A rose, while B fell',
    points: [
      ['Tàu hỏa', '20 → 70 triệu'],
      ['Xe buýt', '60 → 40 triệu'],
      ['So sánh', 'Hai xu hướng ngược chiều'],
    ],
  },
  '11-2': {
    rule: 'A had overtaken B by + thời điểm',
    points: [
      ['2018', 'Tàu hỏa vẫn ít khách hơn'],
      ['2020', 'Tàu hỏa vượt xe buýt'],
      ['Độ chính xác', 'Không suy đoán năm giao nhau'],
    ],
  },
  '11-3': {
    rule: 'A and B + hai giá trị + respectively',
    points: [
      ['2016–2018', 'Xe buýt dẫn đầu'],
      ['2020–2022', 'Tàu hỏa dẫn đầu'],
      ['Thứ tự', 'Ghép đúng phương tiện và số liệu'],
    ],
  },
  '12-1': {
    rule: 'the most popular + danh từ + among + nhóm',
    points: [
      ['12–14 tuổi', 'Bơi lội đứng đầu'],
      ['15–17 tuổi', 'Âm nhạc đứng đầu'],
      ['Hai nhóm', 'Mỹ thuật cùng thấp nhất'],
    ],
  },
  '12-2': {
    rule: 'twice as many + danh từ số nhiều + as',
    points: [
      ['Tỷ số', '80 ÷ 40 = 2 lần'],
      ['Hiệu số', '80 − 40 = 40 học sinh'],
      ['Chọn cách nói', 'Gấp đôi hoặc hơn 40 người'],
    ],
  },
  '12-3': {
    rule: 'A attracted as many students as B',
    points: [
      ['Bơi lội', 'Nhóm nhỏ tuổi đông hơn'],
      ['Âm nhạc', 'Nhóm lớn tuổi đông hơn'],
      ['Mỹ thuật', 'Cùng 30 học sinh'],
    ],
  },
  '13-1': {
    rule: 'X accounted for + tỷ lệ + of + tổng',
    points: [
      ['Tổng thể', 'Ngân sách hộ gia đình'],
      ['Thành phần', 'Chi tiêu nhà ở'],
      ['Tỷ trọng', '40% năm 2010'],
    ],
  },
  '13-2': {
    rule: 'just over / under + phân số',
    points: [
      ['25%', 'a quarter'],
      ['33,3%', 'about a third'],
      ['35%', 'just over a third'],
    ],
  },
  '13-3': {
    rule: 'A fell from X to Y · a drop of Z percentage points',
    points: [
      ['Giảm', 'Nhà ở và thực phẩm'],
      ['Tăng', 'Giao thông tăng 10 điểm'],
      ['Không đổi', 'Khoản khác giữ ở 20%'],
    ],
  },
  '14-1': {
    rule: 'Giá trị trong ô × đơn vị của bảng',
    points: [
      ['Hàng', 'Thư viện Central'],
      ['Cột', 'Năm 2019'],
      ['Đơn vị', '45 nghìn lượt mượn'],
    ],
  },
  '14-2': {
    rule: 'A and B + xu hướng chung, whereas C + ngoại lệ',
    points: [
      ['Central', 'Tăng liên tục'],
      ['West', 'Tăng liên tục'],
      ['East', 'Giảm rồi tăng trở lại'],
    ],
  },
  '14-3': {
    rule: 'Tăng tương đối = (cuối − đầu) ÷ đầu × 100%',
    points: [
      ['West', '20 → 40 nghìn'],
      ['Mức tăng', '20 nghìn lượt'],
      ['Tỷ lệ', 'Tăng 100% tức gấp đôi'],
    ],
  },
  '15-1': {
    rule: 'the number of + người · the percentage of + nhóm',
    points: [
      ['Hình 1', 'Tổng khách, nghìn người'],
      ['Hình 2', 'Khách quay lại, %'],
      ['Đối chiếu', 'Ghép dữ liệu cùng năm'],
    ],
  },
  '15-2': {
    rule: 'Overall, + xu hướng hình 1 + while + xu hướng hình 2',
    points: [
      ['Lượng khách', 'Dao động rồi đạt đỉnh'],
      ['Khách quay lại', 'Tỷ lệ tăng đều'],
      ['Khác biệt', 'Năm 2020 hai hướng trái ngược'],
    ],
  },
  '15-3': {
    rule: 'Số người quay lại = tổng khách × tỷ lệ',
    points: [
      ['Tổng năm 2020', '30.000 người'],
      ['Tỷ lệ', '40% quay lại'],
      ['Kết quả', '12.000 người'],
    ],
  },
  '16-1': {
    rule: 'from + bước đầu + to + sản phẩm cuối',
    points: [
      ['Đầu vào', 'Chai nhựa đã qua sử dụng'],
      ['Xử lý', 'Làm sạch, nghiền và nung chảy'],
      ['Đầu ra', 'Chai nhựa mới'],
    ],
  },
  '16-2': {
    rule: 'Chủ ngữ + am / is / are + V3',
    points: [
      ['Đặt vật lên trước', 'The bottles'],
      ['Chọn động từ be', 'are'],
      ['Thêm phân từ', 'sorted and washed'],
    ],
  },
  '16-3': {
    rule: 'After being + V3, chủ ngữ + be + V3',
    points: [
      ['Trước', 'Chai được rửa'],
      ['Sau', 'Chai được nghiền'],
      ['Chủ ngữ', 'Hai bước cùng tác động lên chai'],
    ],
  },
  '17-1': {
    rule: 'in + khu vực + of + địa điểm',
    points: [
      ['Hướng', 'Bắc ở phía trên'],
      ['Mốc cố định', 'Đường chính và sông'],
      ['Thời gian', 'Hai năm đều ở quá khứ'],
    ],
  },
  '17-2': {
    rule: 'A replaced B ↔ B was replaced by A',
    points: [
      ['Trước', 'Đất nông nghiệp'],
      ['Sau', 'Khu dân cư'],
      ['Vị trí', 'Phía tây bắc'],
    ],
  },
  '17-3': {
    rule: 'Vị trí + thay đổi + while + điểm giữ nguyên',
    points: [
      ['Phía bắc', 'Đất nông nghiệp thành nhà ở'],
      ['Phía nam', 'Chợ thành bãi đỗ xe'],
      ['Giữ nguyên', 'Trường học và công viên'],
    ],
  },
  '18-1': {
    rule: 'Đọc trục → chọn hai xu hướng → nhóm theo giai đoạn',
    points: [
      ['Lập dàn ý', 'Hướng thay đổi và vị trí cuối'],
      ['Viết', 'Đối chiếu trước và sau khi vượt'],
      ['Rà soát', 'Đơn vị triệu hành khách'],
    ],
  },
  '18-2': {
    rule: 'So tỷ trọng → xác định mức thay đổi → chọn minh chứng',
    points: [
      ['Lập dàn ý', 'Tìm khoản chi lớn nhất'],
      ['Viết', 'Nhóm giảm và nhóm còn lại'],
      ['Rà soát', 'Tỷ lệ và điểm phần trăm'],
    ],
  },
  '18-3': {
    rule: 'Xác định hướng → chọn mốc cố định → nhóm theo vị trí',
    points: [
      ['Lập dàn ý', 'Các công trình thay đổi'],
      ['Viết', 'Chia khu vực theo đường chính'],
      ['Rà soát', 'Hướng, vị trí và thì'],
    ],
  },
}

export function guideFor(lesson: CourseLesson, tab: number): Guide | undefined {
  if (lesson.essayGuides)
    return tab === 0 ? lesson.essayGuides[0] : tab === 2 ? lesson.essayGuides[1] : undefined
  const topic = lesson.topics.find((t) => t.tab === tab)
  if (topic) return { title: topic.title, example: topic.example, ...extra[topic.sourceId] }
  return guides[lesson.id + '/' + tab]
}

// These tabs introduce reduced clauses, more complex comparisons or perfect forms.
const advancedTabs = new Set([
  '2-2/0',
  '3-1/5',
  '3-3/3',
  '3-5/5',
  '4-2/3',
  '5-3/1',
  '5-3/2',
  '6-2/3',
  '7-2/3',
  '8-3/5',
  '8-4/4',
  '8-4/6',
  '9-1/3',
  '9-4/2',
])
export const advancedRule = (lesson: CourseLesson, tab: number) =>
  !!guideFor(lesson, tab)?.advanced || advancedTabs.has(lesson.id + '/' + tab)
