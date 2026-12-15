import {
  read,
  drill,
  table,
  note,
  sample,
  figure,
  list,
  car,
  elderly,
  goods,
  medals,
  spending,
  recurring,
  instruction,
  type Flow,
} from './blocks.ts'
export const overview: Flow = {
  '3-1': [
    read(
      36,
      'Cách viết đoạn khái quát',
      'Bài học thứ hai trong chuỗi bốn bài hướng dẫn viết Writing Task 1 sẽ trình bày:',
      list(
        'Thông tin chung và tầm quan trọng của đoạn khái quát – Overview.',
        'Cách lựa chọn các đặc điểm (features) chính xác cho hai dạng biểu đồ chính: Biểu đồ động (Dynamic Chart) và Biểu đồ tĩnh (Static Chart).',
        'Hướng dẫn chi tiết các kỹ thuật làm bài (Techniques) kèm những lưu ý quan trọng.',
      ),
      recurring,
    ),
    read(
      37,
      'Đoạn khái quát – Overview là gì?',
      'Đoạn khái quát đơn giản chỉ là một đoạn tóm lược những đặc điểm (features)/khuynh hướng (trends) chính và quan trọng nhất trong biểu đồ, quy trình hay bản đồ.',
      'Đoạn khái quát thường là **đoạn thứ hai** trong bài và có độ dài từ **hai đến ba câu**. Nó sẽ ảnh hưởng trực tiếp đến những gì bạn viết ở phần còn lại của bài Writing Task 1.',
    ),
    read(
      37,
      'Tầm quan trọng của đoạn khái quát',
      'Đoạn khái quát là một trong những điểm mà giám khảo tập trung vào, vì nó thể hiện khả năng xác định thông tin quan trọng nhất trong biểu đồ cũng như khả năng nhận dạng xu hướng, so sánh của bạn. Nhìn vào hệ thống chấm điểm, ta có thể thấy rằng từ “overview” được nhắc đến ba lần:',
      table(
        'Task Achievement|Mô tả trong sách',
        'Band 5|Recounts detail mechanically with no clear overview; there may be no data to support the description.',
        'Band 6|Presents an overview with information appropriately selected.',
        'Band 7|Presents a clear overview of main trends, differences or stages.',
      ),
      'Điều này có nghĩa là để đạt được band 5 cho tiêu chí Đáp ứng yêu cầu đề bài, ta phải đưa ra được đoạn khái quát. Không có nó, ta chỉ có thể đạt mức dưới 5. Nếu biết lựa chọn số liệu phù hợp đưa vào đoạn khái quát, ta sẽ đạt được band 6, và nếu đoạn khái quát thể hiện được xu hướng chính hay những khác biệt rõ rệt, ta sẽ đạt được band 7 cho tiêu chí này.',
      note(
        'Đoạn trên là cách giải thích của sách. Khi tự đánh giá, cần đối chiếu toàn bộ tiêu chí hiện hành. Một đặc điểm riêng lẻ chưa đủ để xác định band.',
        'Ghi chú bổ sung',
      ),
    ),
    read(
      38,
      'Cách lựa chọn những đặc điểm chính xác',
      'Để tìm được đặc điểm và xu hướng chính xác của biểu đồ, ta phải hiểu và nắm rõ từng dạng biểu đồ, đồ thị khác nhau có thể gặp trong đề thi. Có hai dạng biểu đồ chính:',
      '**1. Biểu đồ động (Dynamic Chart)** thể hiện số liệu thay đổi theo thời gian.',
      figure('elderly'),
      '**2. Biểu đồ tĩnh (Static Chart)** thể hiện số liệu tại một mốc thời gian cố định.',
      sample(goods),
      figure('goods'),
    ),
    drill(
      39,
      'Bài tập 1 · Phân loại biểu đồ',
      1,
      7,
      'Xác định các biểu đồ dưới đây là biểu đồ động hay biểu đồ tĩnh.',
    ),
  ],
  '3-2': [
    read(
      40,
      '3. Phân tích',
      'Đối với biểu đồ động, ta sẽ nhìn vào khuynh hướng (trend) là tăng, giảm hay không đổi. Đối với biểu đồ tĩnh, ta sẽ tìm những đặc điểm (features) để so sánh và đối chiếu với nhau.',
      '**3.1.** Khi nhìn vào biểu đồ động, ta cần trả lời được những câu hỏi sau:',
      list(
        'Số liệu thay đổi như thế nào từ điểm bắt đầu đến điểm kết thúc?',
        'Số liệu nhìn chung tăng, giảm hay ít dao động?',
        'Có khác biệt nào đáng kể trong xu hướng chung của biểu đồ không?',
        'Giá trị lớn nhất và nhỏ nhất?',
      ),
    ),
    drill(
      40,
      'Bài tập 2 · Dân số già',
      1,
      1,
      'Hãy nhìn vào biểu đồ bên dưới và chọn ra những đặc điểm đáng chú ý nhất.',
      sample(elderly, 'Đề bài'),
    ),
    read(
      41,
      '3.2. Phân tích biểu đồ tĩnh',
      'Khi nhìn vào biểu đồ tĩnh, ta cần trả lời được những câu hỏi sau đây:',
      list(
        'Giá trị lớn nhất và nhỏ nhất?',
        'Những khác biệt nào đáng chú ý nhất?',
        'Có sự tương đồng nào giữa các số liệu không?',
        'Có trường hợp ngoại lệ nào không?',
      ),
    ),
    drill(
      41,
      'Bài tập 3 · Hàng tiêu dùng',
      2,
      2,
      'Hãy nhìn vào biểu đồ bên dưới và chọn ra những đặc điểm nổi bật nhất. Tham khảo các câu hỏi bên trên.',
      sample(goods, 'Đề bài'),
    ),
    drill(
      42,
      'Các kỹ thuật làm bài · Techniques',
      3,
      5,
      'Trước khi tìm hiểu các kỹ thuật để viết một đoạn khái quát tốt, hãy nhìn vào đoạn khái quát ví dụ dưới đây và trả lời những câu hỏi:',
      sample(
        'Overall, the UK spent more money on consumer goods than France in the period given. Both the British and the French spent most of their money on cars whereas the least amount of money was spent on perfume in the UK compared to cameras in France.',
        'Đoạn khái quát',
      ),
    ),
    read(
      42,
      'Ba kỹ thuật viết đoạn khái quát',
      'Để viết một đoạn khái quát tốt, bạn nên làm theo những kỹ thuật sau:',
      list(
        'Một đoạn khái quát cần hai đến ba câu, để bạn mô tả hai đến ba đặc điểm chung của biểu đồ hoặc đồ thị.',
        'Không đưa số liệu vào đoạn khái quát, vì thông tin của đoạn văn này phải là thông tin chung (general) và bạn cần “để dành” số liệu cho phần thân bài (Body).',
        'Đoạn khái quát cần được diễn đạt một cách đơn giản để người đọc hiểu rõ đây là đoạn tóm tắt.',
      ),
    ),
    read(
      43,
      'Một số cụm từ hữu ích để mở đầu',
      sample(
        'It is clear from the graph/table that…\nIt can be seen from the graph/table that…\nAs the graph/table shows,\nAs is shown by the graph/table,\nAs is illustrated by the graph/table,\nFrom the graph/table it is clear that…\nOverall, it is clear/apparent/obvious/evident that…',
        'Phrases',
      ),
      list(
        'Tránh sử dụng các đại từ nhân xưng (Personal Pronouns). Thay vì dùng “We can see from the graph…”, hãy sử dụng các cấu trúc bị động hoặc vô nhân xưng như ở trên.',
        'Tránh sử dụng cách diễn đạt “According to the graph”. Bởi vì cụm từ “according to” có nghĩa chung là thông tin đến từ một người khác hay một nguồn khác mà không phải từ vốn hiểu biết của bản thân. Trong trường hợp đề bài đưa ra một biểu đồ hay bảng biểu, các thông tin đều hiện ra ngay trước mắt người viết lẫn người đọc, vì vậy bạn đều “biết” nó. Điều đó có nghĩa là thông tin đó không đến từ một nguồn khác.',
        'Lưu ý rằng lối diễn đạt “As can be seen from the graph” hoặc “As is shown / illustrated by the table” không chứa chủ ngữ giả “it”.',
        'Tránh dùng từ “presents”, vì nó yêu cầu một danh từ tóm tắt phức tạp theo sau. Ví dụ: “The graph presents an overview of the population growth of America in the last 20 years.”',
      ),
    ),
  ],
  '3-3': [
    read(
      44,
      '1. Biểu đồ đường',
      'Biểu đồ đường thể hiện số liệu thay đổi theo thời gian. Dạng biểu đồ này được dùng khi các số liệu liên kết với nhau, và để thể hiện xu hướng, vì vậy, biểu đồ đường là loại biểu đồ động.',
      sample(car),
      figure('cars'),
      '**Phân tích**',
      list(
        'Số hộ dân sở hữu xe hơi nhìn chung tăng từ năm 1971 đến 2007.',
        'Đường biểu đồ thể hiện số hộ dân sở hữu hai xe hơi có sự tăng trưởng lớn.',
        'Số hộ dân không có xe hơi giảm.',
      ),
      sample(
        'Overall, car ownership in Britain increased between 1971 and 2007. In particular, the number of households with two cars rose, while the number of households without a car fell.',
        'Đoạn khái quát',
      ),
    ),
    drill(
      45,
      'Bài tập 4 · Giao thông',
      1,
      1,
      'Phân tích đề bài sau và viết đoạn khái quát.',
      sample(
        'The graph below shows the average number of UK commuters travelling each day by car, bus or train between 1970 and 2030.',
        'Đề bài',
      ),
      note(
        'Đừng tìm năm hay con số cụ thể. Hãy xác định xu hướng chung trong suốt khoảng thời gian 60 năm.',
        'Mẹo',
      ),
    ),
    read(
      45,
      '2. Biểu đồ cột',
      'Biểu đồ cột có thể là biểu đồ động hoặc biểu đồ tĩnh. Nếu biểu đồ thể hiện khoảng thời gian, đó là biểu đồ động, nghĩa là bạn xác định sự thay đổi nói chung từ lúc bắt đầu đến khi kết thúc khoảng thời gian đó.',
      'Ngược lại, nếu không có khoảng thời gian, thì biểu đồ đó là biểu đồ tĩnh, nghĩa là bạn không thể tìm ra xu hướng chung. Thay vào đó, bạn nên tìm điểm khác biệt và tương đồng giữa những số liệu đề bài đưa ra.',
    ),
    read(
      46,
      '2.1. Biểu đồ cột có xu hướng',
      sample(
        'The bar chart shows the divorce rates in two European countries from 2011 to 2015. ' +
          instruction,
      ),
      figure('divorce'),
      'Có thể thấy:',
      list(
        'Tỷ lệ ly hôn của Thụy Điển có xu hướng giảm.',
        'Tỷ lệ ly hôn của Phần Lan có xu hướng tăng.',
        'Số liệu của cả hai nước đều có sự dao động.',
        'Ban đầu, Phần Lan có tỷ lệ ly hôn thấp hơn, nhưng vào năm 2015 Phần Lan vượt qua Thụy Điển.',
      ),
      sample(
        'Overall, Sweden experienced a downward trend, while Finland showed an upward trend throughout the period. Both countries’ divorce rates had some fluctuations. Although Finland initially had a lower rate, it outraced Sweden at the end of the period.',
        'Sử dụng “overall” để mở đầu',
      ),
    ),
    drill(
      47,
      'Bài tập 5 · Khách tham quan',
      2,
      2,
      'Phân tích đề bài sau và viết đoạn khái quát.',
      sample(
        'The graph below shows the number of visitors to three museums between 2000 and 2005. ' +
          instruction,
        'Đề bài',
      ),
      note(
        'Chỉ ra giá trị cao nhất, thấp nhất qua từng năm và các giá trị có sự thay đổi lớn nhất.',
        'Mẹo',
      ),
    ),
    drill(
      47,
      'Bài tập 6 · Biểu đồ cột không có xu hướng',
      3,
      3,
      '2.2. Biểu đồ cột không có xu hướng (biểu đồ tĩnh). Phân tích đề bài sau và viết đoạn khái quát.',
      sample(medals, 'Đề bài'),
      note(
        'Chỉ ra giá trị lớn nhất/nhỏ nhất hoặc đặc điểm đáng chú ý nhất và sự tương đồng giữa các giá trị.',
        'Mẹo',
      ),
    ),
  ],
  '3-4': [
    read(
      48,
      '3. Biểu đồ tròn',
      'Biểu đồ tròn là một hình tròn được chia thành nhiều phần theo tỷ lệ phần trăm tương ứng. Có hai phương pháp để mô tả đặc điểm chính của biểu đồ tròn.',
      table(
        'Phương pháp|Cách đọc',
        'A|Tìm phần lớn nhất và nhỏ nhất của mỗi biểu đồ tròn.',
        'B|Tìm phần nào trở nên lớn hơn, nhỏ hơn hoặc không thay đổi.',
      ),
    ),
    drill(
      48,
      'Bài tập 7 · Phương pháp A và B',
      1,
      2,
      'Nhìn vào các biểu đồ tròn dưới đây, đọc đoạn khái quát và chỉ ra phương pháp nào được dùng để mô tả các đặc điểm chính của mỗi biểu đồ.',
    ),
    read(
      50,
      'So sánh các mốc thời gian',
      note(
        'Luôn làm nổi bật giá trị phần trăm cao nhất và thấp nhất. Nếu có hai biểu đồ tròn tại hai mốc thời gian khác nhau, bạn phải làm nổi bật những thay đổi chính.',
        'Mẹo cho biểu đồ tròn',
      ),
    ),
    drill(
      50,
      'Bài tập 8 · Năng lượng',
      3,
      9,
      'Viết đoạn khái quát cho đề bài sau:',
      sample('The given graph shows the main source of energy for the USA in 1980 and 1990.', 'Đề bài'),
      figure('energy'),
      'Để tìm ra đặc điểm chính của biểu đồ này, bạn cần trả lời được các câu hỏi dưới đây.',
    ),
  ],
  '3-5': [
    read(
      51,
      '4. Bảng biểu',
      'Để mô tả bảng biểu, bạn phải nhóm các số liệu vào từng danh mục và so sánh các danh mục với nhau thay vì từng “ô số liệu” trong bảng.',
      sample('The table below gives information about the underground railway systems in six cities.'),
      figure('underground'),
      '**Phân tích** · Ta có thể xếp ba hệ thống tàu điện ngầm đầu tiên thành một nhóm “cũ” (dựa vào ngày bắt đầu hoạt động) và ba hệ thống cuối vào nhóm “mới”. Nhóm cũ có số ki-lô-mét hoạt động và số hành khách mỗi năm nhiều hơn nhóm mới.',
      sample(
        'The table compares the six networks in terms of their age, size and the number of people who use them each year. It is clear that the three oldest underground systems are larger and serve significantly more passengers than the newer systems.',
        'Đoạn khái quát',
      ),
    ),
    read(
      52,
      'So sánh giá trị lớn nhất và nhỏ nhất',
      'Nếu không thể so sánh tất cả danh mục, hãy so sánh con số lớn nhất và nhỏ nhất.',
      sample(spending),
      figure('spending'),
      'Có thể thấy:',
      list(
        'Food/Drinks/Tobacco có phần trăm chi tiêu cao nhất.',
        'Leisure/Education có phần trăm thấp nhất.',
      ),
      sample(
        'It is clear that the largest proportion of consumer spending in each country went on food, drinks and tobacco. On the other hand, the leisure/education category has the lowest percentages in the table.',
        'Đoạn khái quát',
      ),
    ),
    drill(
      52,
      'Bài tập 9 · Thu nhập hộ gia đình',
      1,
      1,
      'Viết đoạn khái quát cho đề bài sau.',
      sample(
        'The table illustrates the proportion of monthly household income five European countries spend on food and drink, housing, clothing and entertainment.',
        'Đề bài',
      ),
    ),
  ],
  '3-6': [
    read(
      53,
      '5. Quy trình',
      'Nếu đề bài yêu cầu mô tả một quy trình, bạn có thể nhắc đến tổng số giai đoạn trong quy trình đó và trình bày quy trình bắt đầu và kết thúc ở đâu hoặc như thế nào.',
      sample(
        'The diagram below shows how the Australian Bureau of Meteorology collects up-to-the-minute information on the weather in order to produce reliable forecasts.',
      ),
    ),
    drill(53, 'Tự luyện · Dự báo thời tiết', 1, 1),
    read(
      53,
      '6. Bản đồ',
      'Nếu đề bài yêu cầu mô tả một bản đồ, bạn nên trình bày sự thay đổi và tóm lược những gì đã thay đổi. Ví dụ: Có ba sự thay đổi: parking, bus stops, roundabouts.',
      note(
        'Với bản đồ Chorleywood bên dưới, hãy đọc các mốc xây dựng và vùng phát triển theo chú giải trên hình.',
        'Đọc hình',
      ),
    ),
    drill(54, 'Tự luyện · Chorleywood', 2, 2),
    read(
      54,
      '7. Hai biểu đồ khác nhau',
      'Nếu có hai biểu đồ khác nhau, hãy viết một câu khái quát cho mỗi biểu đồ.',
      sample(
        'The charts below show reasons for travel and the main issues for the travelling public in the US in 2009.',
      ),
    ),
    drill(54, 'Tự luyện · Giao thông ở Mỹ', 3, 3),
    read(
      55,
      '8. Ba biểu đồ trở lên',
      'Nếu có nhiều hơn hai biểu đồ, chúng phải có sự liên kết nhất định với nhau, vì vậy, hãy tìm hai đặc điểm chính.',
      sample(
        'The charts below show the levels of participation in education and science in developing and industrialised countries in 1980 and 1990.',
      ),
    ),
    drill(55, 'Tự luyện · Giáo dục và khoa học', 4, 4),
  ],
  '3-7': [
    read(
      56,
      'Ôn tập · Đoạn khái quát',
      note(
        'Chọn hai đặc điểm nổi bật của từng hình. Hãy tự viết rồi mở biểu tượng con mắt để đối chiếu với đoạn mẫu.',
        'Nhắc nhanh',
      ),
    ),
    drill(56, 'Bài tập về nhà · Overview', 1, 7, 'Viết đoạn khái quát cho những đề bài sau.'),
  ],
}
