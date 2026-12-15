import {
  read,
  drill,
  table,
  note,
  sample,
  figure,
  list,
  visual,
  car,
  elderly,
  recurring,
  instruction,
  type Flow,
} from './blocks.ts'

export const introduction: Flow = {
  '1-1': [
    read(
      12,
      'Cách viết đoạn mở bài',
      'Bài thi Writing trong IELTS được chia làm hai phần: Task 1 và Task 2. Sự khác nhau giữa hai phần cũng như cách thực hiện từng phần sẽ được trình bày chi tiết qua từng bài học trong cuốn sách này.',
      'Ở bài học đầu tiên, bạn sẽ được:',
      list(
        'Giới thiệu tổng quan về IELTS Writing Task 1, kèm các dạng biểu đồ thường gặp và dàn bài cơ bản.',
        'Tìm hiểu về các tiêu chí chấm bài thi Writing Task 1.',
        'Học cách viết đoạn mở bài – Introduction.',
      ),
      recurring,
    ),
    read(
      13,
      'Giới thiệu Writing Task 1',
      'Task 1 là một dạng bài viết báo cáo dựa trên các thông tin cho sẵn được trình bày qua các biểu đồ. Những dạng biểu đồ thường gặp: biểu đồ đường (line graph), biểu đồ cột (bar chart), biểu đồ tròn (pie chart), bảng biểu (table) hoặc hình vẽ mô tả quy trình (process).',
      'Bạn sẽ được yêu cầu mô tả thông tin với độ dài tối thiểu **150 từ**. Dạng bài này nên được hoàn thành trong vòng **20 phút**.',
      visual('types'),
      note(
        'Các từ “graph” và “chart” được dùng thay phiên cho nhau và từ “figure” được dùng để nhắc đến tất cả các loại biểu đồ, đồ thị.',
      ),
    ),
    drill(
      13,
      'Bài tập 1 · Nhận diện biểu đồ',
      1,
      6,
      'Nối các dạng biểu đồ ở bên trái với tên gọi đúng nhất ở bên phải.',
      sample(
        'Pie Chart   ·   Bar Chart   ·   Diagram   ·   Table   ·   Line Graph   ·   Column Graph',
        'Tên gọi để lựa chọn',
      ),
    ),
    read(
      15,
      'Dàn bài',
      'Về cơ bản, dàn bài của Task 1 sẽ có ba phần:',
      visual('outline'),
      'Viết về biểu đồ khác với viết một bài luận. Điều này có nghĩa là:',
      list(
        'Đề bài không yêu cầu bạn phân tích thông tin mà chỉ cần viết báo cáo mô tả khái quát các thông tin được cho.',
        'Vì đây là bài báo cáo, bạn không cần phải viết đoạn mở bài dài giống như khi viết bài luận.',
        'Bạn cũng không cần viết đoạn kết bài, tức là không đưa ra quan điểm của mình về ý nghĩa của các số liệu, thông tin.',
      ),
    ),
  ],
  '1-2': [
    read(
      16,
      'Tiêu chí chấm',
      'Tiêu chí chấm phần thi Writing Task 1 bao gồm bốn yếu tố:',
      list(
        '**Đáp ứng yêu cầu đề bài (Task achievement)** · Câu trả lời của bạn có đáp ứng được yêu cầu của đề bài không?',
        '**Tính gắn kết và mạch lạc (Coherence and cohesion)** · Bài viết của bạn có mạch lạc không? Câu từ, đoạn văn có được sắp xếp hợp lý và kết nối với nhau không?',
        '**Vốn từ vựng (Lexical resource)** · Bạn có sử dụng đa dạng và linh hoạt vốn từ vựng một cách chính xác và hợp lý không? Bạn có mắc lỗi chính tả không?',
        '**Cấp độ ngữ pháp và tính chuẩn xác (Grammatical range and accuracy)** · Bạn có sử dụng đa dạng cấu trúc ngữ pháp không? Bạn có mắc lỗi ngữ pháp không?',
      ),
    ),
    read(
      16,
      'Bảng mô tả band 6–9',
      visual('bands'),
      note(
        'Bảng này theo bản in ở trang 16–18. Mục Chấm AI dùng bản mô tả IELTS Academic tháng 5/2023.',
        'Đối chiếu phiên bản',
      ),
    ),
    drill(18, 'Tự kiểm tra · Bốn tiêu chí', 1, 4, 'Ghi tên hoặc chữ viết tắt của tiêu chí tương ứng.'),
  ],
  '1-3': [
    read(
      19,
      'Introduction · Diễn giải lại yêu cầu',
      'Bạn nên bắt đầu trả lời Task 1 bằng cách giới thiệu dạng biểu đồ trong câu hỏi. Nên viết từ một đến hai câu để nói về nội dung mà biểu đồ thể hiện. Tức là bạn cần **diễn giải lại – paraphrase** (viết lại một câu sử dụng từ ngữ khác nhưng vẫn giữ được ý nghĩa ban đầu) yêu cầu của đề bài.',
      sample(
        'The chart below shows how much leisure time per week was enjoyed by men and women of different employment status.',
        'Câu hỏi',
      ),
      figure('leisure'),
      sample(
        'The bar chart illustrates the amount of leisure time enjoyed by males and females of five categories of employment status in 1998-1999.',
        'Mở bài',
      ),
    ),
    read(
      20,
      '2.1. Thay đổi cách diễn đạt mở bài',
      table(
        'Dạng biểu đồ (chủ ngữ)|Động từ chính|Cụm danh từ – tân ngữ',
        'The chart / graph / table / diagram / map|shows, indicates, illustrates, gives, represents, describes, reveals, compares, demonstrates|the amount of…, the number of…, the proportion of…, information on/about…, data on/about…, that…',
        'The figures / statistics / charts / graphs / graph and table|show, indicate, illustrate, give, represent, describe, reveal, compare, demonstrate|the amount of…, the number of…, the proportion of…, information on/about…, data on/about…, that…',
      ),
      sample(
        'The graphs below give information about computer ownership as a percentage of the population between 2002 and 2010, and by level of education for the years 2002 and 2010.',
        'Ví dụ · Câu hỏi',
      ),
      sample(
        'The bar charts show data about computer ownership as a percentage of the population between 2002 and 2010, and by level of education for the years 2002 and 2010.',
        'Mở bài',
      ),
      note(
        'Phải bỏ từ “below” trong câu hỏi khi viết mở bài. Thay vào đó nên sử dụng từ “given” hoặc “provided”. Ví dụ: The bar charts given show data about… Trong trường hợp này, đại từ quan hệ đã được lược bỏ. The bar charts given = The bar charts which were given.',
      ),
    ),
    drill(
      21,
      'Bài tập 2 · Viết lại mở bài',
      1,
      5,
      'Thay đổi cách diễn đạt mở bài của những câu hỏi sau.',
    ),
  ],
  '1-4': [
    read(
      24,
      'Number, amount và proportion',
      table(
        'Cụm từ|Cách sử dụng|Ví dụ',
        'the number of|Danh từ số nhiều. Không dùng để mô tả phần trăm hoặc danh từ không đếm được như money.|the number of visitors',
        'the amount of|Danh từ không đếm được. Không dùng với danh từ đếm được như person/people.|the amount of money',
        'the proportion of|Danh từ đếm được hoặc không đếm được. Chỉ sử dụng để mô tả phần trăm, không phải con số.|the proportion of people',
      ),
      visual('fraction'),
    ),
    read(
      25,
      'Figure và compare',
      table(
        'The figure for…|Ví dụ',
        'Danh từ số nhiều|the figure for visitors to the UK',
        'Danh từ không đếm được|the figure for unemployment',
        'Các đất nước|the figure for Canada',
        'Phần trăm|the figure (for…) rose to 10%',
      ),
      'Các cách diễn đạt phổ biến:',
      sample(
        'The charts compare two cities in terms of the number of employed people.',
        'Compare something in terms of something',
      ),
      sample(
        'The graph compares the population in 2000 and 2013.',
        'Compare something in year 1 and year 2',
      ),
      sample(
        'The graph provides information about the changing trend of the use of modern technology in homes in the UK.',
        'Information/data on/about + phrase/noun phrase',
      ),
      'Sự khác nhau giữa cụm từ (phrase) và mệnh đề (clause):',
      list(
        '**Cụm từ** là một nhóm các từ không có thành phần chủ ngữ – động từ, được sử dụng như một phần riêng lẻ của lời nói. Ví dụ: Best friend (cụm từ này đóng vai trò như một danh từ). Needing help (cụm từ này đóng vai trò như một tính từ).',
        '**Mệnh đề** là một nhóm các từ bao gồm cả chủ ngữ và động từ. Ví dụ: She is hungry. I am feeling well today.',
      ),
    ),
    drill(26, 'Bài tập 3 · Chọn đáp án đúng', 1, 8, 'Chọn A hoặc B cho mỗi cặp câu.'),
    drill(
      27,
      'Bài tập 4 · Đúng hay sai?',
      9,
      14,
      'Xác định các câu sau đây đúng hay sai. Nếu sai, hãy giải thích lý do.',
    ),
  ],
  '2-1': [
    read(27, '2.2. Kỹ thuật viết lại câu', 'Bạn có thể viết lại câu bằng cách sử dụng từ **HOW**.'),
    drill(
      27,
      'Bài tập 5 · Visitors to Australia',
      1,
      2,
      'Hãy nhìn vào đoạn trích câu hỏi bên dưới. Chủ đề là khách du lịch đến Australia. Hãy viết lại đoạn mở bài bằng hai cách khác nhau.',
      sample(
        'The chart shows information about visitors to Australia, 2000-2008. ' +
          instruction.replace('Summarise', 'Summarize'),
        'Đề bài',
      ),
    ),
    read(
      28,
      'How + clause',
      'Sử dụng cấu trúc “how + clause”, ví dụ:',
      sample('The graph gives information about how many people were employed in India.'),
      'Nếu chủ đề nói về một danh từ không đếm được như “money”, bạn nên sử dụng cụm từ “how much” hoặc “the amount of”.',
      sample(
        'The graph shows information about how much money was earned by three bakeries in London, over a decade between 2000 and 2010.',
        'How much',
      ),
      sample(
        'The graph highlights data about the amount of money which was earned by three bakeries in London, over a ten-year period between 2000 and 2010.',
        'The amount of',
      ),
    ),
    drill(
      28,
      'Bài tập 6 · Coffee production',
      3,
      4,
      'Viết đoạn mở bài cho chủ đề “Coffee production in Kenya, 1999-2006” theo hai cách.',
      sample(
        'The chart shows information about coffee production in Kenya, 1999-2006. ' +
          instruction.replace('Summarise', 'Summarize'),
        'Đề bài',
      ),
    ),
  ],
  '2-2': [
    read(
      29,
      'Hai cách diễn đạt cùng một chủ đề',
      table('Chủ đề', 'Unemployment rates, India and Brazil (1995–2000)'),
      sample(
        'The graph shows information about how many people were unemployed in…',
        'How much / how many',
      ),
      sample(
        'The graph shows data about the number of people who were unemployed in…',
        'The number of / amount of',
      ),
    ),
    drill(29, 'Bài tập 7 · Hoàn thành bảng', 1, 4, 'Viết hai cách cho từng chủ đề.'),
    read(
      29,
      'Viết lại cụm từ bằng từ đồng nghĩa',
      'Bạn có thể viết lại các cụm từ bằng cách sử dụng từ đồng nghĩa:',
      table(
        'Cụm gốc|Cách viết khác',
        'number of|quantity of (không thể dùng thay thế cho amount of)',
        'spending|expenditure',
        'rate|percentage',
        'ratio|proportion',
        'information|data',
        'change|đôi lúc có thể được thay thế bằng increase, decrease hoặc variation',
        'share|portion',
        'place|site',
      ),
    ),
  ],
  '2-3': [
    read(
      29,
      '2.3. Khoảng thời gian',
      table(
        'Thời gian|Cách viết tương đương',
        'from 1985 to 1995|between 1985 and 1995',
        'in 1985|in the year 1985',
        'in 1985 and 1995|in 1985 and 1995 respectively / in the years 1985 and 1995',
      ),
      sample(
        'The table shows consumption rates from 2001 to 2004.\nThe graph shows consumption rates in 2012 and 2015 respectively.',
      ),
    ),
    read(
      30,
      '3. Cách viết lại câu thông dụng',
      sample(
        'The two pie charts below show the online shopping sales for retail sectors in Canada in 2007 and 2009.',
        'Câu hỏi',
      ),
      figure('online'),
      sample(
        'The two pie charts compare the percentages of online shopping sales in the USA for different retail sectors in the years 2005 and 2010.',
        'Mở bài trong sách',
      ),
      'Các từ được thay thế:',
      list(
        'Show được thay thế bằng compare.',
        'Percentages được thêm vào.',
        'Different được thêm vào.',
        'In 2007 and 2009 → In the years 2007 and 2009.',
      ),
      'Như đã thấy, bạn không cần phải viết lại một đoạn mở bài hoàn toàn mới. Chỉ cần lấy chủ đề được cho làm nền tảng và thay đổi hoặc thêm vào một vài chi tiết.',
      note(
        'Đề in Canada, 2007 và 2009. Hình và câu mẫu dùng 2005 và 2010, câu mẫu ghi USA. Khi tự viết, hãy giữ đúng quốc gia và mốc thời gian của đề.',
        'Đối chiếu bản in',
      ),
    ),
    drill(
      31,
      'Bài tập 8 · Năm thành phần của câu',
      1,
      5,
      'Nhìn biểu đồ bên dưới và hoàn thành bảng sau.',
      sample(
        'You should spend about 20 minutes on this task. ' +
          elderly +
          ' ' +
          instruction +
          ' Write at least 150 words.',
        'Đề bài',
      ),
      figure('elderly'),
      table(
        'Chủ ngữ|Động từ|Cái gì (What)|Khi nào (When)|Ở đâu (Where)',
        'The graph below|shows|the proportion of the population aged 65 and over|between 1940 and 2040|in three different countries',
      ),
    ),
  ],
  '2-4': [
    read(
      32,
      'Viết lại bằng từ đồng nghĩa',
      'Bạn có thể viết lại các cụm từ bằng cách sử dụng từ đồng nghĩa:',
      table(
        'Cụm trong đề|Gợi ý trong sách',
        'car ownership|households who own cars',
        'Britain|Great Britain',
        'from 1971 to 2007|between 1971 and 2007',
      ),
    ),
    drill(32, 'Bài tập 9 · Viết đoạn mở bài', 1, 1, sample(car, 'Câu hỏi'), figure('cars')),
  ],
  '2-5': [
    read(
      33,
      'Ôn tập · Viết mở bài',
      note(
        'Xác định loại biểu đồ, đối tượng, nơi chốn, thời gian và đơn vị. Giữ nguyên ý khi thay đổi cách diễn đạt.',
        'Nhắc nhanh',
      ),
    ),
    drill(33, 'Bài tập về nhà · Introduction', 1, 6, 'Viết mở bài cho những chủ đề sau.'),
  ],
}
