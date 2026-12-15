import {
  read,
  drill,
  table,
  note,
  sample,
  figure,
  list,
  goods,
  recurring,
  type Flow,
} from './blocks.ts'
export const stationary: Flow = {
  '7-1': [
    read(
      85,
      'Mô tả biểu đồ tĩnh',
      'Với **biểu đồ tĩnh**, hãy so sánh các nhóm dữ liệu tại cùng một thời điểm.',
      list(
        '**Nhận diện** Đọc đơn vị và nhóm dữ liệu.',
        '**So sánh** Nêu tương đồng và khác biệt.',
        '**Tỷ lệ** Viết về phần trăm và phân số.',
        '**Rà soát** Kiểm tra đối tượng và số liệu.',
      ),
      recurring,
    ),
    read(
      86,
      'Giới thiệu biểu đồ tĩnh',
      'Biểu đồ tĩnh (Static chart) là dạng biểu đồ không thể hiện xu hướng (Trend) thay đổi theo thời gian. Đặc trưng của dạng biểu đồ này là tất cả số liệu đều thuộc về một khung thời gian xác định (một năm, một tháng,…) hoặc không có thời gian cụ thể/không nhắc đến thời gian.',
      'Biểu đồ tĩnh có nhiều dạng, như biểu đồ cột (Bar chart), biểu đồ tròn (Pie chart) hoặc bảng biểu (Table). Ở dạng bài này, thay vì mô tả sự thay đổi của số liệu, bạn phải mô tả sự giống nhau và khác nhau, lớn hơn, nhỏ hơn giữa chúng tại một mốc thời gian, hay còn gọi là phương pháp **so sánh – đối chiếu (compare and contrast)**.',
      sample(goods),
      figure('goods'),
      figure('reasons'),
      figure('spending'),
    ),
    read(
      87,
      'Ngôn ngữ so sánh và tương phản',
      'Để so sánh các thông tin đề bài đưa ra, bạn phải nắm vững phương pháp, cấu trúc, ngôn ngữ dùng riêng cho phép so sánh.',
      '**1. Sử dụng tính từ so sánh hơn và so sánh nhất (Comparative and Superlative Adjectives)**',
      'So sánh hơn được dùng để so sánh hai đối tượng với nhau:',
      sample('Cheetahs are faster than tigers.'),
      'So sánh nhất được dùng để so sánh một đối tượng với một nhóm những đối tượng khác:',
      sample('The tiger is the largest of the four big cats.'),
    ),
    drill(
      87,
      'Bài tập 1 · Biến đổi tính từ',
      1,
      24,
      'Nhập dạng **so sánh hơn** và **so sánh nhất** của mỗi tính từ vào hai ô tương ứng.',
      table(
        'Adjective + -er|More / less|The + adjective + -est|The most / the least',
        'busier|more comfortable|the busiest|the most comfortable',
      ),
    ),
  ],
  '7-3': [
    read(
      88,
      'Đối chiếu tính từ',
      'Hãy nhớ lại cách chuyển tính từ sang dạng so sánh ở bài tập 1. Khi nào bạn thêm **-er** hoặc **-est**? Hãy thử tìm một tính từ trái nghĩa cho mỗi từ.',
    ),
    drill(
      88,
      'Bài tập 2 · Tìm từ trái nghĩa',
      1,
      24,
      'Tìm từ trái nghĩa cho từng tính từ trong bài tập 1. Có thể có nhiều cách trả lời.',
    ),
  ],
  '7-2': [
    read(
      88,
      'Quy luật biến đổi tính từ',
      'Dưới đây là những quy luật cơ bản:',
      table(
        'Quy luật|Ví dụ|So sánh hơn|So sánh nhất',
        'Một âm tiết|high|higher|the highest',
        'Hai âm tiết trở lên|productive|more productive|the most productive',
        'Kết thúc bằng -y|wealthy|wealthier|the wealthiest',
        'Từ ngắn, phụ âm / nguyên âm / phụ âm|hot|hotter|the hottest',
        'Bất quy tắc|good|better|the best',
        'Bất quy tắc|bad|worse|the worst',
        'Bất quy tắc|far|farther / further|the farthest / the furthest',
        'Bất quy tắc|old|elder / older|the eldest / the oldest',
        'Bất quy tắc|many / much|more|most',
        'Bất quy tắc|little|less|least',
      ),
    ),
    drill(88, 'Bài tập 2 · Rút ra quy luật', 1, 1),
    drill(
      89,
      'Bài tập 3 · Đặt câu so sánh',
      2,
      7,
      'Chọn một tính từ phù hợp cho mỗi cặp từ rồi viết câu so sánh hơn.',
      sample('The countryside is quieter than the city.'),
    ),
  ],
  '7-4': [
    read(
      89,
      'Giá cà phê tại năm quốc gia',
      'Đọc giá bằng bảng Anh (£). Chú ý đối tượng của câu là “coffee” hay “the cost of a coffee”.',
      figure('coffee'),
    ),
    drill(
      89,
      'Bài tập 4 · So sánh hơn',
      1,
      5,
      'Hãy nhìn vào biểu đồ và viết câu so sánh hơn về thông tin trong biểu đồ, sử dụng các gợi ý sau.',
    ),
    drill(
      90,
      'Bài tập 5 · Xếp hạng giá',
      6,
      10,
      'Hoàn thành các câu sau, sử dụng thông tin trong biểu đồ ở bài tập 4.',
    ),
  ],
  '8-1': [
    read(
      90,
      '2. Cấu trúc so sánh bằng',
      sample(
        'The percentages of women and men who studied languages at university were very similar.\nA similar amount of gas and electricity was used domestically in homes.\nThe figures for 2012 were very similar to the figures for 2013.',
        'Similar (to)',
      ),
      sample(
        'The percentage of females who studied at university in 2011 was almost exactly the same as in 2012.',
        'The same as…',
      ),
    ),
    read(
      90,
      '3. Cấu trúc so sánh NOT AS… AS',
      sample('Subject 1 is/are not as + adjective + as + Subject 2', 'Cấu trúc'),
      sample('Coffee in France is not as expensive as in the UK.'),
      'Sử dụng cấu trúc này một cách tự tin sẽ giúp bài viết của bạn trở nên linh hoạt.',
    ),
    drill(91, 'Bài tập 6 · Viết lại câu', 1, 1, 'Sử dụng cấu trúc Not as… as… để viết lại câu.'),
    drill(
      91,
      'Bài tập 7 · So sánh thông tin',
      2,
      4,
      'Viết câu so sánh cho những cặp thông tin dưới đây.',
    ),
  ],
  '8-2': [
    read(91, 'So sánh số liệu trên biểu đồ', figure('subjects')),
    drill(
      91,
      'Bài tập 8 · Môn học yêu thích',
      1,
      3,
      'Hãy nhìn vào biểu đồ và viết ba câu so sánh số liệu thể hiện trên biểu đồ.',
    ),
    drill(
      91,
      'Bài tập 9 · Viết lại câu so sánh',
      4,
      7,
      'Viết lại các câu so sánh hơn bên dưới, sử dụng cấu trúc Not as + tính từ (trong khung) + as.',
      sample('high · popular · expensive · successful', 'Tính từ'),
    ),
  ],
  '8-3': [
    read(
      92,
      '4. Từ nối (Linking devices)',
      'Sử dụng từ nối để tạo sự liên kết giữa các vế so sánh sự trái ngược nhau.',
      sample(
        'whereas · while · compared to · as opposed to · in comparison with…',
        'Các từ/cụm từ nối phổ biến',
      ),
    ),
    drill(
      92,
      'Bài tập 10 · Tìm từ nối',
      1,
      4,
      'Xác định từ hoặc cụm từ nối hai vế so sánh trong từng câu rồi nhập vào ô trả lời.',
    ),
    drill(
      93,
      'Bài tập 11 · Phân biệt cấu trúc',
      5,
      5,
      'Quan sát thành phần theo sau mỗi từ nối rồi nêu điểm khác nhau về cấu trúc.',
      sample(
        'Monster Hits Records sold 230,000 CDs, while Crooners plc sold 225,000.\nMonster Hits Records sold 230,000 CDs, as opposed to 225,000 for Crooners plc.',
        'Hai cách so sánh',
      ),
    ),
    read(
      93,
      'Cấu trúc ngữ pháp',
      '**1. Mệnh đề, whereas / while + mệnh đề**',
      sample(
        'There are only 3 million in France, while there are 4 million miles of train lines in the UK.\nHoặc\nWhile there are 4 million miles of train lines in the UK, there are only 3 million in France.',
      ),
      '**2. Mệnh đề + compared to / as opposed to / in comparison with + danh từ hoặc cụm danh từ**',
      sample(
        'Prices in the UK are high compared to (prices in) Canada and Australia.\nHoặc\nCompared to (prices in) Canada and Australia, prices in the UK are high.',
      ),
    ),
    drill(93, 'Bài tập 12 · Tìm và sửa lỗi', 6, 7, 'Hãy tìm và sửa lỗi trong những câu sau.'),
  ],
  '8-4': [
    read(
      94,
      'Hoàn thành vế so sánh',
      table(
        'Từ nối|Thành phần theo sau',
        'while / whereas|mệnh đề',
        'as opposed to / compared to|danh từ hoặc cụm danh từ',
      ),
    ),
    drill(94, 'Bài tập 13 · Nối ý', 1, 4, 'Hoàn thành mỗi câu bằng từ nối và một ý so sánh phù hợp.'),
    read(
      94,
      'Các từ và cụm từ nối thể hiện sự tương phản khác',
      sample(
        'The most popular form of holiday among the Welsh was self-catering with over 60% choosing to cook for themselves. In contrast, only 5% of the English chose this form of vacation and hotel accommodation was much more popular at 48%.',
        'In contrast',
      ),
      sample(
        'Almost 50% of the English, Scots and Northern Irish chose to stay in a hotel for their holiday. In comparison, staying in self-catering accommodation was much less popular with around 10% of people choosing this.',
        'In comparison',
      ),
      sample(
        'The general pattern was for hotel accommodation to be the most popular with around half the people choosing it. The majority of the Welsh, however, chose to stay in self-catering accommodation.',
        'However',
      ),
      sample(
        'It is clear that a majority of the British chose to stay in hotel for their holiday. On the other hand, there was an exception to this because over 50% of the Welsh opted for self-catering accommodation.',
        'On the other hand',
      ),
      sample('Although 15% of the French read novels, only 5% of the British do.', 'Although'),
      sample(
        'Almost 25% of French females study maths with a private tutor, but nearly 60% study English with one.',
        'But',
      ),
    ),
    drill(
      95,
      'Bài tập 14 · Khí đốt tự nhiên',
      5,
      14,
      'Quan sát bảng biểu sau.',
      figure('gas'),
      'Nhìn vào ngôn ngữ so sánh và tương phản trong khung, chọn từ đúng nhất và hoàn thành câu dựa theo thông tin của bảng biểu phía trên.',
      sample(
        'times more · nearly · the lowest · However · biggest · same · while · least · far more · Just under · Than',
        'Từ cho sẵn',
      ),
    ),
  ],
  '9-1': [
    read(
      96,
      '**Tỷ lệ** Viết về phần trăm và phân số.',
      'Vì so sánh thường đi kèm số liệu, nên ngôn ngữ tỷ lệ (Percentage language) rất quan trọng.',
      '**Percent** có nghĩa là số phần so với một trăm phần – phần trăm, còn từ **Percentage** được dùng rộng hơn với nghĩa là tỷ lệ.',
      'Ta có thể nói “the percentage/proportion of women in the workforce has risen”, nhưng không thể nói “the percent of women in the workforce has risen”. Ngược lại, ta buộc phải dùng “percent” khi nói “the population of Japan increased by 2 percent”.',
    ),
    read(
      97,
      'Từ vựng thể hiện phần trăm',
      sample('account for / make up / comprise / constitute + số phần trăm', 'Mẫu diễn đạt'),
      sample(
        'Water accounts for the majority of human body.\nWomen made up/constituted a significant percentage of the workforce.\nFossil fuel emissions accounted for the majority of greenhouse gases.',
      ),
      '**Các động từ liên quan khác**',
      table(
        'Động từ|Ý nghĩa|Ví dụ',
        'Amounted to|Đạt tổng cộng một lượng cụ thể.|Paper and cardboard amounted to 21% of the total household waste.',
        'Stand at|Ở hoặc đạt đến một mức cụ thể.|The population of Vietnam stood at about 90 million in 2013.',
        'Reach|Đạt đến một mức cụ thể hoặc cao hơn.|The consumption of fossil fuels reached the highest levels in recent years.',
      ),
    ),
    read(
      97,
      'Các lỗi thường gặp',
      'Nhìn vào những biểu đồ dưới đây và tiêu đề của chúng. Bên dưới mỗi biểu đồ là một câu mô tả ngắn gọn về biểu đồ đó. Bạn có phát hiện lỗi sai nào không?',
      figure('australia'),
      sample(
        'From 1975 to 2000, hamburgers increased dramatically from 10 to 100 times per year. At the same time, fish and chips fell significantly to just under 40.',
        'Câu cần kiểm tra',
      ),
      figure('travel'),
      sample(
        'While buses fell from just over 25% to around 16% in 2000, cars increased dramatically to over 35%. Meanwhile, bikes fell over this time frame.',
        'Câu cần kiểm tra',
      ),
    ),
    read(
      98,
      'Xác định đúng đối tượng',
      'Bạn đã tìm ra lỗi sai chưa? Chúng ta có nên sử dụng “hamburgers increase”, “chips fall”, “cars increase”, “buses fall” không?',
      'Lưu ý rằng: hamburgers tự nó không thể tăng hoặc giảm được, tương tự, xe hơi không thể tự giảm hoặc tăng. Chính xác phải là: lượng tiêu thụ (the consumption) hamburgers hoặc fish and chips có thể giảm hoặc tăng, và lượng sử dụng (usage) xe hơi, xe đạp hoặc xe buýt có thể tăng hoặc giảm. Sau đây là một vài gợi ý viết lại:',
      sample(
        'From 1975 to 2000, the consumption of hamburgers increased dramatically from 10 to 100 times per year. At the same time, the number of times that fish and chips were eaten fell significantly to just under 40.',
        'Lượng tiêu thụ',
      ),
      sample(
        'While bus usage fell from just over 25% to around 16% in 2000, cars as a mode of travel increased dramatically to over 35%. Meanwhile, the use of bikes fell over this time frame.',
        'Lượng sử dụng',
      ),
      note(
        'Phải đọc kỹ đề bài và xác định đúng đối tượng cần so sánh. Khi phân tích đề bài, bạn phải xác định đối tượng của biểu đồ là gì, hay cái gì đang được đo lường, so sánh.',
      ),
      'Xác định sai đối tượng là một lỗi cơ bản, thường gặp trong bài thi IELTS Writing Task 1. Và nó khiến bạn mất điểm ở tiêu chí đáp ứng yêu cầu đề bài.',
    ),
    drill(
      99,
      'Bài tập 15 · Sửa câu',
      1,
      10,
      'Dưới đây là những câu ví dụ từ các biểu đồ IELTS mà đối tượng bị xác định sai. Ở cuối mỗi câu có một từ trong ngoặc là từ còn thiếu. Hãy viết lại câu đúng, sử dụng những từ trong ngoặc ấy (có thể bạn sẽ phải thêm vào một vài thông tin như “the number of” hoặc thay đổi dạng của từ còn thiếu).',
      sample(
        'Cinema’s increased from 2000 to 2005. (attendance)\n→ Cinema’s attendance increased from 2000 to 2005.\nHoặc: The number of people attending/who attended the cinema increased from 2000 to 2005.',
      ),
    ),
  ],
  '9-2': [
    read(
      100,
      'Câu trả lời mẫu',
      sample('The pie charts compare ways of accessing the news in the UK and Brazil.', 'Đề bài'),
      figure('news'),
    ),
    drill(
      101,
      'Bài tập 16 · Đọc và tìm dẫn chứng',
      1,
      4,
      'Đọc đoạn văn và trích dẫn ví dụ về so sánh hơn, so sánh nhất, từ nối hoặc tỷ lệ theo yêu cầu từng câu.',
    ),
  ],
  '9-3': [
    read(
      102,
      'Luyện tập · Viết đoạn thân bài',
      note(
        'So sánh từng nhóm chi tiêu, tìm phần lớn nhất và nhỏ nhất rồi lựa chọn số liệu minh họa.',
        'Nhắc nhanh',
      ),
    ),
    drill(
      102,
      'Luyện tập · Chi tiêu của người tiêu dùng',
      1,
      1,
      'Viết đoạn thân bài (mô tả, so sánh số liệu) cho đề bài sau.',
    ),
    drill(
      103,
      'Bài tập về nhà · Đề 1',
      2,
      2,
      'Viết các đoạn thân bài (mô tả, so sánh số liệu) cho những đề bài sau.',
    ),
  ],
  '9-4': [
    read(
      103,
      'Ôn tập · So sánh và đối chiếu',
      note('Xác định đại lượng được đo, đơn vị và nhóm đối tượng trước khi viết.', 'Nhắc nhanh'),
    ),
    drill(
      103,
      'Bài tập về nhà · Đề 2–4',
      1,
      3,
      'Viết các đoạn thân bài (mô tả, so sánh số liệu) cho những đề bài sau.',
    ),
  ],
}
