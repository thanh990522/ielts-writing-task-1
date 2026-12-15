import {
  read,
  drill,
  table,
  note,
  sample,
  figure,
  list,
  visual,
  elderly,
  recurring,
  type Flow,
} from './blocks.ts'
const exercise =
  'Hãy nhìn vào những biểu đồ dưới đây và viết câu mô tả sự thay đổi bằng hai cách: kết hợp động từ với trạng từ, kết hợp tính từ với danh từ.'
const homework = 'Viết các đoạn thân bài (mô tả, so sánh số liệu) cho những đề bài sau.'
export const dynamic: Flow = {
  '4-1': [
    read(
      60,
      'Mô tả biểu đồ động',
      'Có hai dạng biểu đồ chính trong Writing IELTS Task 1 là: Biểu đồ thay đổi theo thời gian – Biểu đồ động (Dynamic Chart) và Biểu đồ không thay đổi theo thời gian – Biểu đồ tĩnh (Static Chart). Trong bài học này, bạn sẽ được tìm hiểu:',
      list('Thế nào là biểu đồ động?', 'Ngôn ngữ mô tả xu hướng (Trend)', 'Cách sử dụng thì phù hợp'),
      recurring,
    ),
    read(
      61,
      'Giới thiệu biểu đồ động',
      'Biểu đồ động (Dynamic Chart) là biểu đồ thể hiện xu hướng thay đổi theo thời gian, được thể hiện bằng nhiều dạng khác nhau, như biểu đồ đường, biểu đồ cột, biểu đồ tròn hoặc bảng biểu.',
      'Đặc trưng của biểu đồ động là khoảng thời gian (time period) – thường được thể hiện ngay trên tiêu đề của biểu đồ (ví dụ: the annual earnings of three bakeries in London, 2000-2010) – và sự thay đổi (trend).',
      figure('internet'),
      figure('wildlife'),
    ),
    read(
      61,
      'Ngôn ngữ mô tả xu hướng',
      'Để mô tả xu hướng, bạn cần biết các từ vựng biểu thị sự tăng – giảm – không đổi:',
      visual('trends'),
      'Ngoài ra, để thể hiện sự tăng/giảm trong một khoảng thời gian, ta có dùng những từ thể hiện sự biến động (fluctuation) như: fluctuate, vary. Tham khảo hai bảng từ vựng dưới đây.',
    ),
    read(
      62,
      'Danh từ và động từ chỉ xu hướng',
      table(
        'Danh từ|Động từ|Thì quá khứ',
        'a rise|rise|rose',
        'an increase|increase|increased',
        'a growth|grow, go up|grew, went up',
        'a soar|soar|soared',
        'a surge|surge|surged',
        'a climb|climb|climbed',
        'a jump|jump|jumped',
        'an improvement|improve|improved',
        'a recovery|recover|recovered',
        'a fall|fall|fell',
        'a decrease / decline|decrease / decline|decreased / declined',
        'a drop|drop|dropped',
        'a reduction|reduce / go down|reduced / went down',
        'a dip|dive|dived / dove',
        'a plunge|plunge|plunged',
        'a plummet|plummet|plummeted',
        'a fluctuation|fluctuate|fluctuated',
        'a variation|vary|varied',
        'a plateau (= stay at the same level after an increase)|level off / level out|leveled off / leveled out',
      ),
    ),
    read(
      63,
      'Tính từ và trạng từ',
      table(
        'Tính từ|Trạng từ',
        'sudden|suddenly',
        'rapid|rapidly',
        'quick|quickly',
        'dramatic|dramatically',
        'sharp|sharply',
        'steep|steeply',
        'steady|steadily',
        'consistent|consistently',
        'smooth|smoothly',
        'continual|continually',
        'stable|stably',
        'gradual|gradually',
        'slow|slowly',
        'slight|slightly',
      ),
      'Nhìn chung, có hai cách thể hiện xu hướng cụ thể.',
    ),
    read(
      63,
      '1. Kết hợp động từ với trạng từ',
      'Bạn có thể kết hợp động từ (Verbs) với trạng từ (Adverbs) để thể hiện mức độ của xu hướng.',
      sample('Subject + verb + adverb', 'Cấu trúc ngữ pháp'),
      sample('The annual income increased steadily.\n(Thu nhập hằng năm tăng một cách ổn định.)'),
      'Khi kết hợp động từ với trạng từ, bạn phải xem trạng từ đó có phù hợp với xu hướng đang đề cập không, ví dụ:',
      list(
        'Tăng/giảm nhanh, đột ngột: suddenly, rapidly, quickly, sharply…',
        'Tăng/giảm bình thường: steadily, smoothly, stably…',
        'Tăng/giảm chậm, từ từ: gradually, slowly, slightly…',
      ),
    ),
    drill(
      64,
      'Bài tập 1 · Xếp động từ vào nhóm',
      1,
      19,
      'Hãy đặt các động từ sau ở thì quá khứ vào cột thích hợp trong bảng dưới đây. Sử dụng từ điển nếu cần.',
      table('A|B|C|D', 'Tăng trưởng|Giảm sút|Tăng trưởng mạnh|Giảm sút mạnh'),
    ),
    read(
      64,
      'Khi nào cần trạng từ?',
      note(
        'Các động từ mô tả sự tăng trưởng hoặc giảm sút mạnh như soared hoặc plummeted không cần trạng từ theo sau, vì chúng ta đã biết rằng chúng mô tả sự thay đổi lớn. Tuy nhiên, tất cả những động từ ở hai cột đầu cần một trạng từ theo sau để người đọc biết bạn đang nói về sự tăng trưởng hoặc giảm sút như thế nào.',
      ),
    ),
  ],
  '4-2': [
    read(
      65,
      'Chọn trạng từ phù hợp',
      note(
        'Đọc từng từ trong khung và phân biệt mức độ thay đổi với tốc độ thay đổi.',
        'Gợi ý luyện tập',
      ),
    ),
    drill(
      65,
      'Bài tập 2 · Phân loại trạng từ',
      1,
      7,
      'Những trạng từ nào trong khung dưới đây mô tả từng trường hợp?',
      sample(
        'considerably · dramatically · gradually · marginally · negligibly · rapidly · remarkably · sharply · significantly · slightly · steadily · strikingly',
        'Từ cho sẵn',
      ),
    ),
    read(
      65,
      'Cấu trúc ngữ pháp',
      table(
        'Chủ ngữ (cụm danh từ)|Động từ|Trạng từ',
        'The price of oil|rose|gradually.',
        'The price of oil|has risen|dramatically.',
      ),
    ),
  ],
  '4-3': [
    read(
      65,
      'Chủ ngữ + động từ + trạng từ',
      sample('The price of oil rose gradually.\nThe price of oil has risen dramatically.'),
    ),
    drill(
      65,
      'Bài tập 3 · Hoàn thành câu',
      1,
      5,
      'Hãy nhìn vào biểu đồ dưới đây và hoàn thành các câu sau với một động từ và trạng từ thích hợp.',
      sample(elderly, 'Đề bài'),
      figure('elderly'),
    ),
    read(
      66,
      '2. Kết hợp tính từ với danh từ',
      'Bạn có thể mô tả sự thay đổi bằng các tính từ (Adjectives) và danh từ (Nouns).',
      list(
        'Các danh từ thể hiện xu hướng như: a rise, a fall, an increase, a growth, a reduction, a plunge…',
        'Các tính từ thể hiện mức độ của xu hướng như: rapid, dramatical, steep, consistent, continual, gradual…',
      ),
      'Ghép danh từ và tính từ lại với nhau bạn sẽ được một cụm thể hiện xu hướng tốt hơn, ví dụ: **a noticeable increase** (một sự tăng trưởng đáng chú ý).',
    ),
  ],
  '4-4': [
    read(
      67,
      'Chuyển từ loại',
      'Các danh từ thể hiện xu hướng có thể kết hợp với tính từ để mô tả mức độ của sự thay đổi.',
      sample('a noticeable increase', 'Cụm danh từ'),
    ),
    drill(67, 'Bài tập 4 · Dạng danh từ', 1, 16, 'Hoàn thành bảng sau với thể danh từ của động từ.'),
  ],
  '4-5': [
    read(
      67,
      'Từ trạng từ sang tính từ',
      note(
        'Đa số trường hợp, để tạo ra một tính từ, bạn chỉ cần bỏ đi đuôi -ly của trạng từ, ví dụ sharply – sharp. Nhưng có vài trường hợp khác, bạn cần phải thay đổi cách viết của từ đó một chút, ví dụ stably – stable.',
        'Ghi chú',
      ),
    ),
    drill(
      67,
      'Bài tập 5 · Dạng tính từ',
      1,
      8,
      'Hãy viết thể tính từ của những trạng từ sau. Kiểm tra chính tả bằng từ điển.',
    ),
    read(
      68,
      'Hai cấu trúc ngữ pháp thường dùng',
      sample('There + was/were + adj + N + in + noun phrase', 'Cấu trúc 1'),
      sample(
        'There was a gradual rise in the price of oil.\nThere has been a sharp drop in the price of oil.',
      ),
      sample('Subject + witnessed / saw / observed / underwent + adj + N', 'Cấu trúc 2'),
      sample(
        'The price of oil witnessed a sharp drop from 2000 to 2008.\nThe number of students underwent a quick drop in 2005.',
      ),
    ),
  ],
  '4-6': [
    read(
      68,
      'Áp dụng cấu trúc danh từ',
      sample(
        'There was a gradual rise in the price of oil.\nThe price of oil witnessed a sharp drop from 2000 to 2008.',
      ),
    ),
    drill(
      68,
      'Bài tập 6 · Mô tả sự thay đổi',
      1,
      5,
      'Hãy viết một câu với tính từ và danh từ để mô tả từng sự thay đổi trong biểu đồ dưới đây.',
      sample(elderly, 'Đề bài'),
      figure('elderly'),
    ),
  ],
  '4-7': [
    read(
      69,
      'Hai cách mô tả cùng một thay đổi',
      table(
        'Cách thứ nhất|Cách thứ hai',
        'Subject + verb + adverb|There + was/were + adj + N + in + noun phrase',
      ),
    ),
    drill(69, 'Bài tập 7 · Biểu đồ A–E', 1, 5, exercise),
  ],
  '4-8': [
    read(
      70,
      'Dao động và ổn định',
      sample('fluctuate · vary · level off · level out · remain stable', 'Từ gợi ý'),
    ),
    drill(70, 'Bài tập 7 · Biểu đồ F–J', 1, 5, exercise),
  ],
  '5-1': [
    read(
      72,
      '3. Sử dụng giới từ một cách chính xác',
      'Khi mô tả xu hướng, bạn phải sử dụng giới từ (Prepositions) một cách chính xác, điều này sẽ giúp bạn tăng điểm ngữ pháp. Ngữ pháp chiếm 25% số điểm của bạn trong kỹ năng viết của IELTS. Nếu các số liệu được tường thuật không chính xác, bạn có thể mất điểm ở tiêu chí đáp ứng đề bài.',
      sample(
        'at / between / on / in / by / from – to / of / over / during',
        '3.1. Các giới từ phổ biến',
      ),
      note(
        'Bạn phải xác định xem danh từ hay động từ đang sử dụng có cần đi kèm giới từ hay không nếu dùng chung với con số cụ thể.',
      ),
      table(
        'Từ loại|Ví dụ',
        'Danh từ|There was an increase in the population after 1228.',
        'Danh từ|There was a population increase of 30% after 1228.',
        'Động từ|The population increased by 20,000 after 1998.',
      ),
      'Câu đầu tiên không có số liệu cụ thể, tuy nhiên, trong câu thứ hai, bạn có thể thấy giới từ được thay đổi vì theo sau nó là một con số. Ở câu thứ ba, sau động từ “increased”, bạn phải sử dụng giới từ by. Tuy nhiên, hãy nhìn vào ba câu dưới đây:',
      table(
        'Từ loại|Ví dụ',
        'Động từ|Sales of cars dropped from 30,000 units to 10,500 units over a 3 year period.',
        'Danh từ|Car sales saw a decrease from 30,000 units to 10,500 units over a 3 year period.',
        'Động từ|Car sales increased from 10,000 units to 23,000 units over a 3 year period.',
      ),
      'Trong những ví dụ trên, các giới từ theo sau động từ hay danh từ đều giống nhau. Để diễn đạt một sự thay đổi đi xuống hoặc đi lên từ điểm này sang điểm khác, bạn có thể sử dụng cụm **from… to**.',
    ),
    read(
      73,
      'Áp dụng vào biểu đồ đường',
      figure('london'),
      sample(
        '1. The proportion of passengers dropped from 400 to just under 150.\n2. The proportion of passengers dropped by just over 150.\n3. There was a decrease in passengers from 400 to just under 150.',
        'Ví dụ theo bản in',
      ),
      'Như bạn thấy, điểm bắt đầu là 400 và điểm kết thúc là dưới 150, nên ta sử dụng from… to. Tuy nhiên, nếu muốn trình bày về lượng thay đổi giữa hai điểm, hãy sử dụng giới từ by như ở câu thứ hai. Câu thứ ba chứa danh từ là “a decrease” nên ta có thể sử dụng giới từ in theo sau.',
      note(
        'Theo hai mốc 400 và dưới 150, chênh lệch phải là hơn 250. Câu 2 của bản in ghi “just over 150”.',
        'Đối chiếu số liệu',
      ),
    ),
    read(
      74,
      'Decline by và decline to',
      'Cẩn trọng khi sử dụng giới từ by và to. Hãy nhìn vào ví dụ về cách sử dụng “Decline by” và “Decline to” (tương tự với xu hướng tăng dần Increase to / Increase by) trong biểu đồ đường dưới đây để mô tả sự thay đổi từ tháng 4 đến tháng 5 và tháng 5 đến tháng 6:',
      figure('declineTo'),
      sample(
        'From April to May, the figure declined to 15%.\nFrom May to June, the figure increased to 30%.',
        'To · Giá trị đạt tới',
      ),
      'Biểu đồ đường bên dưới mô tả sự thay đổi từ tháng 4 đến tháng 5 và từ tháng 6 đến tháng 7:',
      figure('declineBy'),
      sample(
        'From April to May the figure declined by 15%.\nFrom June to July the figure increased by a very small amount.',
        'By · Mức thay đổi',
      ),
      note(
        'Có sự khác biệt lớn trong cách sử dụng những giới từ trên. Hãy suy nghĩ cẩn thận xem đó là gì? Những lỗi đơn giản với by và to có thể làm bạn bị mất điểm đấy!',
      ),
    ),
    read(
      75,
      '3.2. Giới từ biểu thị khoảng thời gian hoặc ngày tháng',
      'Hãy chú ý cách sử dụng in / over / during / between / at. Khi mô tả khoảng thời gian, năm hoặc tháng, bạn cần sử dụng “in” và “over”.',
      sample(
        'Car production increased by 20% in 2010.\nSales of iPhones declined in January.\nVisitor numbers witnessed fluctuations over the 5 year period.\nCoal exports declined considerably over the two decades.\nPassenger numbers showed a slight increase during the whole period.',
        'In + tháng/năm · Over / During + khoảng thời gian',
      ),
      sample(
        'Car production increased sharply between 2010 and 2012.\nThe proportion of visitors to the museum saw declines between January and November.',
        'Between / And · Bắt đầu và kết thúc một khoảng thời gian',
      ),
      sample(
        'The proportion of car exports stood at 30,000 in 2012.\nSales figures for electronics ended at just under 25% in the last quarter.\nIn 1990 the figure for nuclear energy used in France began at 50%.',
        'Begin at / End at / Stood at',
      ),
    ),
    drill(
      75,
      'Bài tập 8 · Thể thao trẻ em',
      1,
      6,
      'Nhìn các biểu đồ dưới đây, điền vào chỗ trống bằng cách sử dụng các từ trong khung (một số từ có thể được dùng nhiều hơn một lần).',
      sample('at · between · on · in · by · from · to · of · over · during · and', 'Giới từ và từ nối'),
      note('Đây chỉ là những câu viết cho mục đích luyện tập, không phải câu trả lời mẫu.'),
    ),
  ],
  '5-2': [
    read(
      76,
      'Chọn giới từ theo ngữ cảnh',
      table(
        'Ý nghĩa|Cụm từ',
        'Mốc đầu và cuối|from… to… / between… and…',
        'Độ thay đổi|increase by / a rise of',
        'Giá trị tại một mốc|stood at / peaked at',
      ),
    ),
    drill(
      76,
      'Bài tập 9 · Điền giới từ',
      1,
      20,
      'Hoàn thành những câu sau, sử dụng giới từ thích hợp:',
      sample(
        'for · at · on · to · in · by · from · between · of · up · down · with · and · during',
        'Từ cho sẵn',
      ),
    ),
  ],
  '5-3': [
    read(
      78,
      'Thì trong Writing Task 1',
      'Nếu muốn đạt điểm cao trong bài viết IELTS Task 1, bạn phải sử dụng thì cho phù hợp. Bạn phải nhìn vào tiêu đề của biểu đồ và thông tin trong hai trục tọa độ để xác định phạm vi thời gian. Điều này sẽ giúp bạn biết mình nên dùng thì nào.',
      visual('time'),
      'Dưới đây là các thì có thể sử dụng trong Task 1. Chọn sử dụng thì nào phụ thuộc vào thông tin thể hiện trong biểu đồ. Đây không phải là danh sách đầy đủ tất cả các thì trong tiếng Anh.',
    ),
    read(
      78,
      'Hiện tại hoàn thành và tiếp diễn',
      '**1. Hiện tại hoàn thành** · Ta sử dụng thì này để nói về một hành động xảy ra tại một thời điểm không xác định trước thời điểm hiện tại. Khoảng thời gian chính xác không quan trọng. Trong bài viết Task 1, ta sử dụng thì hiện tại hoàn thành để nói về những thay đổi đã xảy ra trong một khoảng thời gian.',
      sample('The price of oil has fallen by $5 a barrel every week since July.'),
      '**2. Hiện tại hoàn thành tiếp diễn** · Chúng ta sử dụng thì hiện tại hoàn thành tiếp diễn để thể hiện một sự việc bắt đầu trong quá khứ và kéo dài liên tục đến hiện tại.',
      sample('Oil prices have been decreasing since July.'),
    ),
    read(
      79,
      'Tương lai hoàn thành và quá khứ đơn',
      '**3. Tương lai hoàn thành** · Ta sử dụng thì tương lai hoàn thành để diễn tả một sự việc sẽ được hoàn thành tại một thời điểm nhất định ở tương lai. Có thể dùng kèm với giới từ by hoặc in.',
      sample('The price of oil will have reached $300 a barrel by 2020.'),
      '**4. Quá khứ đơn** · Ta sử dụng thì quá khứ đơn để nói về một hành động bắt đầu và kết thúc tại một thời điểm nhất định trong quá khứ.',
      sample('The price of oil fell from $150 in Jan 2014 to $50 in Jan 2015.'),
    ),
    drill(
      79,
      'Bài tập 10 · Người dùng Internet',
      1,
      6,
      'Điền vào chỗ trống trong đoạn mô tả biểu đồ bằng những động từ ở thì quá khứ đơn bên dưới.',
      sample('rose to · were · used · reached · was (×2)', 'Động từ'),
      figure('internet'),
    ),
  ],
  '5-4': [
    read(
      80,
      'Hai mốc thời gian',
      table(
        'Quá khứ đơn|Hiện tại hoàn thành',
        'Hành động đã kết thúc ở một mốc trong quá khứ.|Thay đổi trong một khoảng thời gian liên quan tới hiện tại.',
      ),
    ),
    drill(
      80,
      'Bài tập 11 · Chia động từ',
      1,
      7,
      'Nhìn vào biểu đồ bên dưới và điền vào chỗ trống những động từ trong ngoặc chia ở thì quá khứ đơn hoặc hiện tại hoàn thành.',
      figure('students'),
    ),
  ],
  '6-1': [
    read(
      81,
      'Câu trả lời mẫu',
      sample(elderly, 'Đề bài'),
      figure('elderly'),
      '**178 words, band 9** · Theo chú thích của sách. Bài mẫu được chia theo đoạn trong phần đáp án.',
    ),
    drill(
      81,
      'Tự luyện · Viết báo cáo hoàn chỉnh',
      1,
      1,
      'Viết bài của bạn hoặc mở đáp án để đọc và phân tích bài mẫu.',
    ),
  ],
  '6-2': [
    read(
      82,
      'Mô tả và so sánh số liệu',
      note(
        'Nhóm số liệu theo xu hướng hoặc giai đoạn. Nêu mốc đầu, mốc cuối và những thay đổi đáng kể.',
        'Nhắc nhanh',
      ),
    ),
    drill(
      82,
      'Luyện tập · Lượng phát thải',
      1,
      1,
      'Viết đoạn thân bài (mô tả, so sánh số liệu) cho đề bài sau.',
    ),
    drill(83, 'Bài tập về nhà · Đề 1', 2, 2, homework),
  ],
  '6-3': [
    read(
      83,
      'Đọc dữ liệu trước khi viết',
      note('Chú ý đơn vị, năm khảo sát và những đối tượng cần so sánh.', 'Nhắc nhanh'),
    ),
    drill(83, 'Bài tập về nhà · Đề 2–4', 1, 3, homework),
  ],
}
