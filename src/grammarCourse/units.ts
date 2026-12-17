import { gap, type Lesson } from './model.ts'
export const syllabus: Lesson[] = [
  {
    id: 1,
    topic: 'Holidays and travel',
    focus: 'Simple tenses',
    title: 'Các thì đơn và hiện tại hoàn thành',
    rules: [
      [
        'Hiện tại đơn',
        'S + V(s/es)',
        'Thói quen, sự thật hoặc lịch trình cố định. Sau does, động từ về nguyên mẫu.',
        'The coach [leaves] at six every morning.',
      ],
      [
        'Quá khứ đơn',
        'S + V2 / V-ed',
        'Việc đã xong hoặc thói quen thuộc một giai đoạn đã kết thúc. Hỏi với did + S + V.',
        'We [spent] a week in Finland last year.',
      ],
      [
        'Hiện tại hoàn thành',
        'S + have / has + V3',
        'Kinh nghiệm chưa gắn với thời điểm đã kết thúc, tin mới hoặc kết quả còn ở hiện tại.',
        'I [have lost] my passport, so I can’t check in.',
      ],
      [
        'Khoảng thời gian còn tiếp diễn',
        'since + mốc • for + khoảng',
        'Dùng hiện tại hoàn thành nếu trạng thái bắt đầu trong quá khứ và vẫn tiếp tục. V3 là quá khứ phân từ.',
        'Nikolas [has lived] in Moscow [since] 2010.',
      ],
    ],
    tip: 'Khi trả lời Speaking, bắt đầu bằng thì của câu hỏi. Sau đó chuyển thì nếu bạn kể thêm một chuyến đi cụ thể.',
    drills: [
      {
        title: 'Chọn thì theo mốc thời gian',
        questions: [
          gap(
            'The sun often {shines} in Morocco.',
            'Often chỉ đặc điểm thường thấy. Sun là số ít.',
            'shone/shines/has shone',
          ),
          gap(
            'What time {does the bus leave} tomorrow?',
            'Hỏi lịch xe cố định, dùng does trước chủ ngữ.',
            'does the bus leave/did the bus leave/has the bus left',
          ),
          gap(
            'John {went} to Finland last year.',
            'Last year là mốc đã kết thúc.',
            'goes/has gone/went',
          ),
        ],
      },
      {
        title: 'Du lịch và thay đổi nơi ở · Chia động từ trong ngoặc',
        questions: [
          gap(
            'International tourism {has grown} (grow) considerably since 1990.',
            'Since nối mốc 1990 với hiện tại. Grow → grew → grown.',
          ),
          gap(
            'When I was a child, we {visited} (visit) our grandparents every summer.',
            'Every summer nằm trong thời thơ ấu đã qua.',
          ),
          gap(
            "I {have known|'ve known} (know) my neighbours for five years and we still meet every day.",
            'Know là trạng thái còn tiếp diễn, đi với have known.',
          ),
        ],
      },
    ],
  },
  {
    id: 2,
    topic: 'Free time',
    focus: 'Continuous tenses',
    title: 'Các thì tiếp diễn',
    rules: [
      [
        'Hiện tại tiếp diễn',
        'am / is / are + V-ing',
        'Hành động ngay lúc nói, tình huống tạm thời hoặc xu hướng đang thay đổi.',
        'More people [are taking up] hiking.',
      ],
      [
        'Quá khứ tiếp diễn',
        'was / were + V-ing',
        'Dựng bối cảnh cho một sự kiện ngắn hoặc mô tả hai hoạt động đồng thời trong quá khứ.',
        'I [was reading] when the phone rang.',
      ],
      [
        'Hiện tại hoàn thành tiếp diễn',
        'have / has been + V-ing',
        'Nhấn quá trình kéo dài tới hiện tại hoặc vừa dừng nhưng vẫn có dấu hiệu.',
        'You look exhausted. [Have] you [been running]?',
      ],
      [
        'Động từ trạng thái',
        'think = tin rằng • be thinking = đang cân nhắc',
        'Know, own và believe thường dùng dạng đơn. Đổi nghĩa có thể làm thay đổi cách chia.',
        'I [think] she [is thinking] about joining a club.',
        true,
      ],
    ],
    tip: 'Trong biểu đồ có mốc đã kết thúc, dùng quá khứ đơn để chốt số liệu. Quá khứ tiếp diễn giúp đặt hai xu hướng vào cùng một bối cảnh.',
    drills: [
      {
        title: 'Nhận diện hoạt động',
        questions: [
          gap(
            'I can’t help right now. I {am watching} a film.',
            'Right now xác định việc đang diễn ra.',
            'was watching/am watching/watch',
          ),
          gap(
            'While we {were cycling} home yesterday, it started to rain.',
            'Mưa bắt đầu giữa lúc đạp xe.',
            'are cycling/have been cycling/were cycling',
          ),
          gap('I {own} two guitars.', 'Own chỉ quyền sở hữu.', 'own/am owning'),
        ],
      },
      {
        title: 'Thể thao và giải trí · Chia dạng tiếp diễn',
        questions: [
          gap(
            "She is out of breath because she {has been running|'s been running} (run) for an hour.",
            'Quá trình vừa diễn ra giải thích tình trạng hiện tại.',
          ),
          gap(
            'At 8 pm yesterday the players {were training} (train).',
            'Một thời điểm nằm giữa buổi tập trong quá khứ.',
          ),
          gap(
            'More and more older people {are using} (use) the Internet these days.',
            'These days và more and more báo hiệu xu hướng hiện tại.',
          ),
        ],
      },
    ],
  },
  {
    id: 3,
    topic: 'Fame',
    focus: 'Past tenses',
    title: 'Quá khứ hoàn thành và thói quen cũ',
    rules: [
      [
        'Xếp thứ tự sự kiện',
        'had + V3 → V2',
        'Quá khứ hoàn thành đánh dấu việc xảy ra trước một mốc quá khứ khác.',
        'By the time she won, she [had made] six films.',
      ],
      [
        'Nhấn thời lượng',
        'had been + V-ing',
        'Một quá trình dẫn tới tình trạng hoặc thời điểm trong quá khứ.',
        'He [had been touring] for months when he fell ill.',
      ],
      [
        'Trạng thái và thói quen cũ',
        'used to + V • didn’t use to + V',
        'Diễn tả điều từng đúng nhưng nay đã khác, kể cả trạng thái như be hay own.',
        'The press [used to respect] their privacy.',
      ],
      [
        'Hành động lặp lại',
        'mốc quá khứ + would + V',
        'Đặt bối cảnh trước, sau đó dùng would cho hành động lặp lại. Với trạng thái kéo dài, ưu tiên used to.',
        'As a child, she [would sing] at family parties.',
        true,
      ],
    ],
    tip: 'Trong bài đọc, đánh dấu thời điểm thành công rồi tìm các sự kiện đã xảy ra từ trước. Trình tự kể có thể khác trình tự thời gian.',
    drills: [
      {
        title: 'Chọn cách kể về người nổi tiếng',
        questions: [
          gap(
            'Before his first hit, he {had never performed} abroad.',
            'Never tính đến mốc có bản hit đầu tiên.',
            'has never performed/had never performed',
          ),
          gap(
            'The theatre {used to be} a cinema, but now hosts plays.',
            'Be mô tả trạng thái đã thay đổi.',
            'would be/used to be',
          ),
          gap(
            'Every Friday after rehearsals, the actors {would meet} for coffee.',
            'Một thói quen lặp lại trong bối cảnh quá khứ.',
            'would meet/would met',
          ),
        ],
      },
      {
        title: 'Tiểu sử nghệ sĩ · Điền dạng phù hợp theo gợi ý',
        questions: [
          gap(
            "By 2005, she {had recorded|'d recorded} (record) three albums.",
            'Đếm kết quả đã hoàn tất trước 2005.',
          ),
          gap(
            "He was tired because he {had been rehearsing|'d been rehearsing} (rehearse, tiếp diễn) all night.",
            'Thời lượng tập luyện giải thích vì sao anh mệt.',
          ),
          gap(
            'She didn’t {use to enjoy} (use to / enjoy) publicity.',
            'Did đã mang dấu hiệu quá khứ nên dùng use.',
          ),
        ],
      },
    ],
  },
  {
    id: 4,
    topic: 'Education',
    focus: 'Future 1',
    title: 'Will và be going to',
    rules: [
      [
        'Quyết định ngay',
        'will / ’ll + V',
        'Đề nghị, hứa hẹn hoặc quyết định khi đang nói.',
        'You look confused. I[’ll explain] it again.',
      ],
      [
        'Kế hoạch có trước',
        'am / is / are going to + V',
        'Người nói đã có ý định trước khi nói.',
        'I’ve drawn up a timetable. I[’m going to revise] every day.',
      ],
      [
        'Dự đoán và bằng chứng',
        'I think + S + will • dấu hiệu → be going to',
        'Will thường nêu dự đoán cá nhân. Going to nhấn mạnh bằng chứng đang thấy.',
        'Look at those queues. We[’re going to be] late.',
      ],
      [
        'Sẵn lòng và từ chối',
        'Will you + V? • won’t + V',
        'Hỏi người khác có sẵn lòng làm việc gì. Won’t còn diễn tả sự từ chối hoặc máy không hoạt động.',
        'The printer [won’t start].',
      ],
    ],
    tip: 'Khi nghe, phân biệt ý định ban đầu với quyết định sau cùng. Hãy đợi người nói xác nhận địa điểm hoặc dịch vụ.',
    drills: [
      {
        title: 'Chọn cách nói phù hợp nhất với ý định',
        questions: [
          gap(
            'I’ve already made a study plan. I {am going to} revise daily.',
            'Kế hoạch đã có trước.',
            'am going to/have been',
          ),
          gap(
            'I think more students {will} take online courses in the future.',
            'Dự đoán về tương lai sau I think.',
            'would have/will',
          ),
          gap(
            'You’ve forgotten your pen? I {will} lend you mine.',
            'Quyết định cho mượn ngay khi nghe tin.',
            'was going to/will',
          ),
        ],
      },
      {
        title: 'Ngày nhập học · Điền theo gợi ý',
        questions: [
          gap(
            "Look at the clock! We {are going to miss|'re going to miss} (going to / miss) the lecture.",
            'We cần are trước going to.',
          ),
          gap(
            'The computer {won’t|will not} (will, phủ định) accept my password.',
            'Won’t là dạng rút gọn của will not.',
          ),
          gap(
            '{Will} you help me find the library? (will)',
            'Đặt will trước chủ ngữ trong lời nhờ.',
          ),
        ],
      },
    ],
  },
  {
    id: 5,
    topic: 'The Internet',
    focus: 'Future 2',
    title: 'Hành động tại một mốc tương lai',
    rules: [
      [
        'Lịch hẹn đã thu xếp',
        'am / is / are + V-ing + mốc tương lai',
        'Dùng khi đã thống nhất thời gian, địa điểm hoặc người tham gia.',
        'We [are meeting] the designer tomorrow.',
      ],
      [
        'Tương lai tiếp diễn',
        'will be + V-ing',
        'Hành động sẽ đang diễn ra tại thời điểm nêu ra. Câu hỏi dạng này cũng dùng để hỏi kế hoạch lịch sự.',
        'At noon, I [will be watching] a live stream.',
      ],
      [
        'Tương lai hoàn thành',
        'will have + V3',
        'Tính tới một hạn chót, kết quả sẽ hoàn tất. By có nghĩa là chậm nhất vào lúc đó.',
        'By Friday, the site [will have moved] to a new server.',
      ],
      [
        'Tương lai hoàn thành tiếp diễn',
        'will have been + V-ing',
        'Nhìn từ một mốc tương lai về khoảng thời gian hành động đã kéo dài.',
        'By June, I [will have been coding] for a year.',
        true,
      ],
    ],
    tip: 'Khi nghe lịch triển lãm, tách riêng ngày bắt đầu và kết thúc. Chú ý dạng nói nhanh của will have.',
    drills: [
      {
        title: 'Chọn thì theo ý nghĩa của mốc',
        questions: [
          gap(
            'We {are meeting} the curator at 10 tomorrow. The appointment is confirmed.',
            'Lịch hẹn đã được xác nhận.',
            'are meeting/have met',
          ),
          gap(
            'At this time tomorrow we {will be testing} the app.',
            'Tại mốc đó việc thử nghiệm đang diễn ra.',
            'were testing/will be testing',
          ),
          gap(
            'By next May the museum {will have digitised} all its records.',
            'All its records nhấn kết quả tại hạn chót.',
            'will have digitised/will have been digitise',
          ),
        ],
      },
      {
        title: 'Triển lãm công nghệ · Chia theo gợi ý',
        questions: [
          gap(
            "By July, she {will have been managing|'ll have been managing} (manage, hoàn thành tiếp diễn) the site for ten years.",
            'For ten years đo khoảng thời gian tính tới tháng Bảy.',
          ),
          gap(
            '{Will you be using} (you / use, tương lai tiếp diễn) the computer at six?',
            'Đảo will trước you, sau đó giữ be using.',
          ),
          gap(
            "By the time visitors arrive, we {will have installed|'ll have installed} (install, tương lai hoàn thành) the screens.",
            'Mệnh đề sau by the time dùng hiện tại đơn, kết quả dùng will have installed.',
          ),
        ],
      },
    ],
  },

  {
    id: 6,
    topic: 'The family',
    focus: 'Word order and punctuation',
    title: 'Trật tự từ và dấu câu',
    rules: [
      [
        'Trục chính của câu',
        'S + V + O / bổ ngữ + thông tin thêm',
        'Đặt chủ ngữ trước động từ. Trạng từ tần suất thường đứng trước động từ thường, sau be.',
        'Family members [don’t always agree] on money.',
      ],
      [
        'Hai tân ngữ',
        'give + người + vật ↔ give + vật + to + người',
        'Đổi vị trí người nhận thì thêm to với give hoặc for với buy.',
        'The state [gives families support]. It [gives support to families].',
      ],
      [
        'Câu hỏi gián tiếp',
        'Do you know + whether / từ hỏi + S + V? ',
        'Chỉ đảo trợ động từ ở câu hỏi chính. Yes/no chuyển thành whether hoặc if.',
        'Do you know [whether extended families are common]?',
      ],
      [
        'Ranh giới mệnh đề',
        'Although A, B. • A. However, B.',
        'Viết hoa đầu câu, dùng dấu phẩy sau mệnh đề phụ mở đầu. Tách hai câu độc lập khi nối bằng however.',
        '[Although] both parents work[,] they share the housework.',
        true,
      ],
    ],
    tip: 'Khi soát bài luận về gia đình, gạch chân chủ ngữ và động từ của từng mệnh đề. Kiểm tra dấu kết câu trước khi thêm từ nối.',
    drills: [
      {
        title: 'Chọn trật tự từ',
        questions: [
          gap(
            'Do you know whether {extended families are} traditional in Japan?',
            'Sau whether giữ trật tự trần thuật.',
            'are extended families/extended families are',
          ),
          gap(
            'The government gives benefits {to poorer families}.',
            'Benefits đứng trước người nhận nên cần to.',
            'to poorer families/poorer families',
          ),
          gap(
            'My parents {are always} supportive.',
            'Always đứng sau động từ be.',
            'always are/are always',
          ),
        ],
      },
      {
        title: 'Sắp xếp các cụm trong ngoặc',
        questions: [
          gap(
            'In the last century, {the father was the main earner}. (the main earner / was / the father)',
            'Chủ ngữ the father, động từ was, bổ ngữ the main earner.',
          ),
          gap(
            'My sister {bought our mother a gift}. (our mother / a gift / bought)',
            'Đặt người nhận ngay sau bought khi không có for.',
          ),
          gap(
            'Although they live apart{,} they speak daily. (điền dấu câu)',
            'Đặt dấu phẩy sau mệnh đề phụ đứng đầu câu.',
          ),
        ],
      },
    ],
  },
  {
    id: 7,
    topic: 'The environment',
    focus: 'Subject–verb agreement',
    title: 'Hòa hợp chủ ngữ và động từ',
    rules: [
      [
        'Tìm danh từ trung tâm',
        'the amount of + N + V số ít',
        'Bỏ qua cụm bổ nghĩa sau of khi xác định số của chủ ngữ. Danh từ không đếm được đi với động từ số ít.',
        'The amount of waste [has fallen].',
      ],
      [
        'Một hay nhiều',
        'this / that + số ít • these / those + số nhiều',
        'Hai yếu tố riêng biệt nối bằng and thường đi với động từ số nhiều. Danh từ tập hợp như team trong Anh–Anh có thể chỉ cả nhóm hay từng thành viên.',
        'Sunlight and water [are] essential.',
      ],
      [
        'Toàn bộ hay từng phần',
        'every / each + N số ít • all + N',
        'Every và each xét từng cá thể. Với all, xét danh từ phía sau là số nhiều hay không đếm được.',
        '[Every tree needs] water. [All trees need] water.',
      ],
      [
        'Lựa chọn trong hai đối tượng',
        'both + N số nhiều • either / neither + N số ít',
        'Both gồm cả hai, either là một trong hai, neither loại cả hai. Trong văn viết trang trọng ưu tiên số ít sau neither of.',
        '[Neither solution is] expensive.',
        true,
      ],
    ],
    tip: 'Trong Reading, thử đặt đáp án trở lại câu rồi kiểm tra dạng số ít hay số nhiều. Chỉ một chữ s cũng thay đổi kết quả.',
    drills: [
      {
        title: 'Chọn động từ',
        questions: [
          gap(
            'Scientists at Oxford University {believe} there are several solutions.',
            'Scientists mới là chủ ngữ.',
            'believes/believe',
          ),
          gap(
            'A new method of breeding rare birds {is} being tested.',
            'Method số ít, dù birds số nhiều.',
            'is/are',
          ),
          gap('Both rivers {flow} into the sea.', 'Both đi với danh từ số nhiều.', 'flows/flow'),
        ],
      },
      {
        title: 'Môi trường · Chia ở hiện tại đơn',
        questions: [
          gap('Every new factory {produces} (produce) waste.', 'Every factory cần động từ số ít.'),
          gap(
            'Neither proposal {addresses} (address) soil pollution.',
            'Neither proposal là chủ ngữ số ít. Sau ss thêm es.',
          ),
          gap(
            'All the water in these tanks {comes} (come) from rainfall.',
            'Water không đếm được. These tanks chỉ bổ sung vị trí.',
          ),
        ],
      },
    ],
  },
  {
    id: 8,
    topic: 'Food',
    focus: 'Countable and uncountable nouns',
    title: 'Danh từ đếm được và lượng từ',
    rules: [
      [
        'Đếm từng đơn vị',
        'a / an + N số ít • many + N số nhiều',
        'Danh từ đếm được có số ít và số nhiều. Số ít thường cần từ hạn định.',
        'We need [an onion] and [two eggs].',
      ],
      [
        'Đo khối lượng',
        'much + N không đếm được • a slice of + N',
        'Bread, rice và equipment thường không đếm trực tiếp. Dùng vật chứa hoặc đơn vị để đếm.',
        'We bought [two bags of rice].',
      ],
      [
        'Đủ một ít hay quá ít?',
        'a few / few + N số nhiều • a little / little + N không đếm được',
        'Có a thường hàm ý vẫn còn một ít. Bỏ a thường nhấn mạnh sự thiếu hụt.',
        'There is [a little] milk left, but [few] eggs remain.',
      ],
      [
        'Đổi nghĩa theo ngữ cảnh',
        'some chicken ↔ a chicken • some coffee ↔ two coffees',
        'Chất liệu hoặc thực phẩm có thể chuyển thành một cá thể hay suất ăn. Some và any dùng được cho cả hai nhóm.',
        'We ordered [two coffees] and [some bread].',
        true,
      ],
    ],
    tip: 'Khi tả món ăn, chuẩn bị sẵn cụm chỉ lượng cho từng nguyên liệu rồi nối các bước nấu bằng first, then và finally.',
    drills: [
      {
        title: 'Chọn lượng từ',
        questions: [
          gap('How {much} flour do we need?', 'Flour là nguyên liệu không đếm được.', 'many/much'),
          gap(
            'There are {a few} tomatoes left, enough for a salad.',
            'Tomatoes đếm được và lượng còn đủ.',
            'a few/a little',
          ),
          gap(
            'There is {little} evidence, so we cannot draw a conclusion.',
            'Evidence không đếm được. Vế sau nhấn mạnh sự thiếu hụt.',
            'a little/little',
          ),
        ],
      },
      {
        title: 'Đặt món · Điền từ gợi ý ở dạng phù hợp',
        questions: [
          gap('Could I have two {slices} (slice) of bread?', 'Chia số nhiều ở đơn vị slice.'),
          gap(
            'We ordered three {coffees} (coffee) at the café.',
            'Coffee ở đây mang nghĩa từng cốc.',
          ),
          gap(
            'How {many} (much / many) ingredients does the dish contain?',
            'Ingredients là số nhiều đếm được.',
          ),
        ],
      },
    ],
  },
  {
    id: 9,
    topic: 'Employment and finance',
    focus: 'Articles',
    title: 'Mạo từ a, an và the',
    rules: [
      [
        'Lần đầu nhắc tới',
        'a / an + danh từ đếm được số ít',
        'Chọn theo âm đầu của từ tiếp theo. An trước âm nguyên âm, a trước âm phụ âm.',
        '[An] economist works at [a] university.',
      ],
      [
        'Đã xác định',
        'the + N đã biết / duy nhất trong ngữ cảnh',
        'Dùng khi người đọc xác định được đối tượng, kể cả qua cụm bổ nghĩa hoặc lần nhắc lại.',
        'She found a job. [The job] pays well.',
      ],
      [
        'Nói chung',
        'Ø + N số nhiều / N không đếm được',
        'Bỏ mạo từ khi nói chung về một nhóm hoặc khái niệm. Ø là vị trí không có mạo từ.',
        '[Inflation] affects [employers].',
      ],
      [
        'Tên riêng và thứ hạng',
        'the UK • Ø Wales • the highest',
        'Tên nước đơn thường không có the. Dùng the với tên chứa kingdom, states và cụm so sánh nhất có danh từ.',
        'Wales recorded [the highest proportion] in [the UK].',
        true,
      ],
    ],
    tip: 'Trong Task 1, viết the percentage of workers in Wales. Phân biệt tỷ lệ làm bán thời gian tại từng vùng với tỷ trọng của vùng trong tổng số lao động cả nước.',
    drills: [
      {
        title: 'Chọn mạo từ · Ø nghĩa là bỏ trống',
        questions: [
          gap(
            'We need {a} system to manage economic instability.',
            'System đếm được và mới được giới thiệu.',
            'a/an/Ø',
          ),
          gap('{Ø} Inflation worries employers everywhere.', 'Nói chung về lạm phát.', 'The/An/Ø'),
          gap(
            'He works as {an} economic adviser.',
            'Economic bắt đầu bằng âm nguyên âm.',
            'a/an/the',
          ),
        ],
      },
      {
        title: 'Đọc số liệu lao động · Điền a, an, the hoặc dấu -',
        questions: [
          gap('{The} graph below compares four countries.', 'Below xác định biểu đồ đang xét.'),
          gap('In 2010, {-|Ø} Wales had the highest figure.', 'Tên riêng Wales không cần mạo từ.'),
          gap(
            'Scotland experienced {an} increase in part-time employment.',
            'Increase là danh từ đếm được bắt đầu bằng âm nguyên âm.',
          ),
        ],
      },
    ],
  },
  {
    id: 10,
    topic: 'Youth',
    focus: 'Linking words and signposting',
    title: 'Từ nối và cách dẫn dắt ý',
    rules: [
      [
        'Dẫn đường cho người đọc',
        'Firstly → Secondly → Finally • In summary',
        'Dẫn các luận điểm theo thứ tự. Với quy trình dùng first, then và afterwards. Dùng for instance để minh họa.',
        '[Firstly,] clubs offer teenagers a safe place to meet.',
      ],
      [
        'Thêm ý',
        'and + thành phần song song • In addition, + mệnh đề',
        'Nối hai ý cùng chiều. Sau in addition to dùng danh từ hoặc V-ing.',
        '[In addition to studying], many teenagers work.',
      ],
      [
        'Tương phản',
        'although + S + V • despite + N / V-ing',
        'However mở một câu tương phản. Whereas có thể đặt giữa hai mệnh đề để so sánh.',
        '[Although] tastes differ, music brings people together.',
      ],
      [
        'Nguyên nhân và hệ quả',
        'because + mệnh đề • because of + N • Therefore, + kết quả',
        'Xác định vế nào giải thích nguyên nhân và vế nào nêu kết quả trước khi nối.',
        'The club closed. [As a result,] attendance fell.',
        true,
      ],
    ],
    tip: 'Khi nghe bài giảng, ghi mũi tên cạnh từ chỉ trình tự. Trong Reading, đối chiếu thứ tự các giai đoạn với từng hàng của bảng.',
    drills: [
      {
        title: 'Chọn từ nối',
        questions: [
          gap(
            'There are few local activities. {Therefore}, many teenagers travel elsewhere.',
            'Đi xa là hệ quả của việc thiếu hoạt động.',
            'However/Therefore',
          ),
          gap(
            '{Despite} its popularity, punk attracted criticism.',
            'Sau despite là cụm danh từ.',
            'Although/Despite',
          ),
          gap(
            'Some groups prefer rock, {whereas} others enjoy pop.',
            'Hai nhóm có sở thích đối lập.',
            'whereas/because of',
          ),
        ],
      },
      {
        title: 'Văn hóa giới trẻ · Hoàn thành cụm nối',
        questions: [
          gap('In addition {to} playing music, they design clothes.', 'In addition to + V-ing.'),
          gap(
            'For {instance|example}, some teenagers dye their hair.',
            'For instance và for example cùng đưa ví dụ.',
          ),
          gap(
            'The event was cancelled because {of} heavy rain.',
            'Heavy rain là cụm danh từ nên cần because of.',
          ),
        ],
      },
    ],
  },

  {
    id: 11,
    topic: 'People and places',
    focus: 'Comparatives and superlatives',
    title: 'So sánh và mức độ chênh lệch',
    rules: [
      [
        'So sánh hơn',
        'adj-er / more + adj + than',
        'Dùng dạng ngắn hoặc more tùy tính từ. So sánh cùng loại đối tượng và dùng less để nói mức thấp hơn.',
        'Rents are [higher than] they were last year.',
      ],
      [
        'So sánh ngang bằng',
        'as + adj + as • the same + N + as',
        'Với lượng, dùng as many trước danh từ đếm được số nhiều và as much trước danh từ không đếm được.',
        'This town has [as many parks as] ours.',
      ],
      [
        'Mức chênh lệch',
        'far / much / slightly + dạng so sánh hơn',
        'Far, considerably nhấn chênh lệch lớn. Slightly, a little diễn tả khác biệt nhỏ. Not nearly as nhấn mạnh khoảng cách.',
        'The new route is [slightly faster] than the old one.',
      ],
      [
        'So sánh nhất',
        'the + adj-est / most + adj • one of the + so sánh nhất + N số nhiều',
        'Xác định nhóm đang xét. Nhớ các dạng bất quy tắc như good → better → best.',
        'It is [one of the busiest cities] in the region.',
        true,
      ],
    ],
    tip: 'Khi nghe hai người so sánh địa điểm, ghi chủ thể bên trái và bên phải dấu lớn hơn. Đổi thứ tự thì phải đảo cả chiều so sánh.',
    drills: [
      {
        title: 'Chọn cách so sánh',
        questions: [
          gap(
            'Stonehenge is {much older} than the Colosseum.',
            'Much tăng mức chênh lệch cho older.',
            'very older/much older',
          ),
          gap(
            'The north does not get as {much} sunshine as the south.',
            'Sunshine không đếm được.',
            'many/much',
          ),
          gap(
            'The village offers the same facilities {as} the town.',
            'Cấu trúc cố định the same ... as.',
            'than/as',
          ),
        ],
      },
      {
        title: 'Thành phố và nông thôn · Hoàn thành câu',
        questions: [
          gap(
            'It is one of the {most attractive} (attractive) places in the area.',
            'Có the và nhóm places nên dùng so sánh nhất.',
          ),
          gap(
            'This flat is slightly {cheaper} (cheap) than ours.',
            'Slightly bổ nghĩa cho cheaper.',
          ),
          gap(
            'The train service is {better} (good) than before.',
            'Dạng so sánh hơn bất quy tắc của good.',
          ),
        ],
      },
    ],
  },
  {
    id: 12,
    topic: 'Crime',
    focus: 'Modals 1',
    title: 'Động từ khuyết thiếu ở hiện tại',
    rules: [
      [
        'Khả năng và cho phép',
        'can / may + V • be able to + V',
        'Can diễn tả năng lực hoặc sự cho phép. May trang trọng hơn khi xin phép.',
        '[May I speak] to a lawyer?',
      ],
      [
        'Nghĩa vụ',
        'must / have to / need to + V',
        'Must nhấn mạnh yêu cầu, have to thường gắn với quy định hoặc hoàn cảnh bên ngoài.',
        'Drivers [have to obey] speed limits.',
      ],
      [
        'Cấm hay miễn bắt buộc?',
        'mustn’t + V ↔ don’t have to / needn’t + V',
        'Mustn’t cấm làm. Don’t have to và needn’t cho phép lựa chọn.',
        'You [mustn’t enter], but you [don’t have to leave] the building.',
      ],
      [
        'Khuyến nghị và khả năng',
        'should / ought to + V • might / may / could + V',
        'Tách điều nên làm khỏi điều có thể xảy ra. Sau modal thuần dùng động từ nguyên mẫu không to.',
        'Schools [should teach] road safety. This [could reduce] accidents.',
        true,
      ],
    ],
    tip: 'Với câu hỏi về giải pháp, thử ghép một khuyến nghị bằng should với một hệ quả có thể xảy ra bằng could.',
    drills: [
      {
        title: 'Phân biệt luật lệ và lời khuyên',
        questions: [
          gap(
            'Entry is forbidden. You {mustn’t} go in.',
            'Forbidden nghĩa là bị cấm.',
            'don’t have to/mustn’t',
          ),
          gap(
            'It is optional. Witnesses {don’t have to} attend this meeting.',
            'Optional cho phép vắng mặt.',
            'mustn’t/don’t have to',
          ),
          gap(
            'I think judges {should} consider community service.',
            'Đây là lời khuyên, sau should dùng consider.',
            'should/should to',
          ),
        ],
      },
      {
        title: 'Phòng ngừa tội phạm · Điền theo gợi ý',
        questions: [
          gap(
            'Better education could {prevent} (prevent) some crimes.',
            'Sau could dùng nguyên mẫu.',
          ),
          gap('Everyone {has to} (have to) follow the law.', 'Everyone là số ít.'),
          gap(
            'Police officers ought {to explain} (explain) the rules clearly.',
            'Ought cần to trước động từ.',
          ),
        ],
      },
    ],
  },
  {
    id: 13,
    topic: 'The planet',
    focus: 'Modals 2',
    title: 'Suy luận và nghĩa vụ trong quá khứ',
    rules: [
      [
        'Suy luận từ dấu vết',
        'must / might / can’t + have + V3',
        'Must diễn tả gần như chắc chắn, might hoặc could là có thể, can’t hoặc couldn’t loại trừ một khả năng.',
        'The river [must have flooded]. There is mud everywhere.',
      ],
      [
        'Năng lực và nghĩa vụ cũ',
        'could + V • was able to + V • had to + V',
        'Could nói về khả năng chung. Was able to nhấn thành công cụ thể. Had to diễn tả điều bắt buộc đã qua.',
        'We [had to move] the camp before the storm.',
      ],
      [
        'Điều đáng lẽ nên làm',
        'should / ought to + have + V3',
        'Nhìn lại và đánh giá một lựa chọn. Shouldn’t have diễn tả việc đã làm nhưng bị cho là sai.',
        'We [should have checked] the forecast.',
      ],
      [
        'Việc không cần làm',
        'needn’t have + V3 ↔ didn’t need to + V',
        'Needn’t have xác nhận đã làm thừa. Didn’t need to chỉ cho biết không bắt buộc, tự nó chưa cho biết có làm hay không.',
        'We [needn’t have carried] water. It was provided.',
        true,
      ],
    ],
    tip: 'Khi nghe thảo luận nghiên cứu, phân biệt kết luận chắc chắn với giả thuyết. Could have không đủ để nói sự kiện thực sự xảy ra.',
    drills: [
      {
        title: 'Nhìn lại chuyến thám hiểm',
        questions: [
          gap(
            'We took spare tents, but the station provided them. We {needn’t have taken} any.',
            'Đã mang theo lều dù không cần.',
            'needn’t have taken/needn’t take',
          ),
          gap(
            'The bridge was closed, so we {had to} turn back yesterday.',
            'Hoàn cảnh đã buộc cả đoàn quay lại.',
            'must have/had to',
          ),
          gap(
            'The volcano might {have caused} the tremors last night.',
            'Phỏng đoán về quá khứ dùng have + V3.',
            'cause/have caused',
          ),
        ],
      },
      {
        title: 'Nghiên cứu khí hậu · Viết lại cụm động từ',
        questions: [
          gap(
            "We {should have measured|should've measured} (should / measure) the temperature yesterday, but forgot.",
            'Đánh giá việc đáng lẽ phải làm.',
          ),
          gap(
            'They {couldn’t have known|could not have known} (could not / know) the risks before any research was done.',
            'Know → known sau have.',
          ),
          gap(
            "The ice {must have melted|must've melted} (must / melt) overnight. The lake is clear now.",
            'Kết quả hiện tại làm cơ sở suy luận về đêm trước.',
          ),
        ],
      },
    ],
  },
  {
    id: 14,
    topic: 'Globalization',
    focus: 'Conditionals',
    title: 'Câu điều kiện',
    rules: [
      [
        'Loại 0 và loại 1',
        'If + hiện tại đơn, hiện tại đơn / will + V',
        'Loại 0 nói quy luật. Loại 1 dự đoán một kết quả tương lai còn có thể xảy ra. Unless mang nghĩa if ... not.',
        'If trade grows next year, jobs [will increase].',
      ],
      [
        'Loại 2',
        'If + quá khứ đơn, would + V',
        'Giả định trái thực tế hiện tại hoặc khó xảy ra. Có thể dùng were cho mọi ngôi trong tình huống giả định.',
        'If travel [were] cheaper, I [would study] abroad.',
      ],
      [
        'Loại 3',
        'If + had + V3, would have + V3',
        'Thay đổi một sự kiện đã qua trong tưởng tượng rồi hình dung một kết quả quá khứ khác.',
        'If the shop [had adapted], it [would have survived].',
      ],
      [
        'Điều kiện hỗn hợp',
        'If + had + V3, would + V + now',
        'Điều kiện quá khứ dẫn đến hệ quả ở hiện tại. Chiều ngược lại dùng if + quá khứ đơn với would have + V3.',
        'If I [had learnt] Spanish, I [would work] overseas now.',
        true,
      ],
    ],
    tip: 'Trong Speaking, nghe kỹ would và mốc thời gian của câu hỏi. Có thể thay would bằng could hay might nếu muốn giảm độ chắc chắn.',
    drills: [
      {
        title: 'Nhận diện thời gian của kết quả',
        questions: [
          gap(
            'As a rule, if demand falls, prices {fall}.',
            'As a rule báo hiệu quy luật chung.',
            'fall/would have fallen',
          ),
          gap(
            'If tariffs rise next month, imports {will cost} more.',
            'Dự báo có điều kiện trong tương lai.',
            'would have cost/will cost',
          ),
          gap(
            'If I {were} bilingual, I would apply now.',
            'Giả định khác hiện tại dùng loại 2.',
            'am/were',
          ),
        ],
      },
      {
        title: 'Thương mại toàn cầu · Chia động từ với would ở vế kết quả',
        questions: [
          gap(
            "The restaurant {would not have closed|wouldn't have closed} (not close) last year if the chain had not opened.",
            'Điều kiện và hệ quả cùng ở quá khứ.',
          ),
          gap(
            "If I had accepted that job abroad, I {would live|'d live} (live) in Paris now.",
            'Now kéo hệ quả về hiện tại.',
          ),
          gap(
            'Unless transport {improves} (improve), costs will rise.',
            'Sau unless dùng hiện tại đơn cho điều kiện tương lai.',
          ),
        ],
      },
    ],
  },
  {
    id: 15,
    topic: 'Culture and modern society',
    focus: 'Reported speech',
    title: 'Câu tường thuật',
    rules: [
      [
        'Người nói và người nhận',
        'say (that) ... • tell + người + (that) ...',
        'Đổi đại từ theo nhân vật đang thuật lại. Tell thường cần tân ngữ chỉ người.',
        '“I love opera.” → She [told me] she loved opera.',
      ],
      [
        'Lùi thì',
        'present → past • past → past perfect • will → would',
        'Khi kể lại ở quá khứ, thường lùi một bậc. Past perfect giữ nguyên. Có thể giữ hiện tại cho sự thật vẫn còn đúng.',
        '“We went.” → They said they [had gone].',
      ],
      [
        'Đổi điểm nhìn',
        'now → then • yesterday → the day before • here → there',
        'Đổi từ chỉ thời gian và nơi chốn khi bối cảnh tường thuật đã thay đổi.',
        '“I’ll come tomorrow.” → He said he would come [the next day].',
      ],
      [
        'Câu hỏi và lời yêu cầu',
        'ask + if / whether / wh- + S + V • ask + người + to V',
        'Dùng trật tự trần thuật cho câu hỏi gián tiếp. Dùng to V để thuật lại yêu cầu, suggest + V-ing để nêu đề xuất.',
        'She asked [where the gallery was].',
        true,
      ],
    ],
    tip: 'Với True, False, Not Given, xác định ai phát biểu từng ý. Ý kiến của nhà nghiên cứu có thể khác nhận định của tác giả.',
    drills: [
      {
        title: 'Chọn cấu trúc tường thuật',
        questions: [
          gap(
            'The curator {told} us the museum was closing.',
            'Có tân ngữ us sau động từ.',
            'said/told',
          ),
          gap(
            'She asked {when the tour began}.',
            'Câu hỏi gián tiếp không đảo trợ động từ.',
            'when did the tour begin/when the tour began',
          ),
          gap(
            'He suggested {visiting} the gallery.',
            'Suggest đi với V-ing khi đề xuất hoạt động.',
            'visiting/to visit',
          ),
        ],
      },
      {
        title: 'Đổi lời trực tiếp sang gián tiếp · Lùi thì và đổi mốc',
        questions: [
          gap(
            "“I went to the opera yesterday.” → She said she {had gone|'d gone} to the opera the day before.",
            'Went chuyển thành had gone.',
          ),
          gap(
            "“We will invest in art.” → They said they {would invest|'d invest} in art.",
            'Will chuyển thành would.',
          ),
          gap(
            '“Come here tomorrow.” → He asked me to go there {the next day|the following day}.',
            'Khi kể lại sau đó, tomorrow chuyển sang the following day.',
          ),
        ],
      },
    ],
  },

  {
    id: 16,
    topic: 'Health and fitness',
    focus: 'Pronoun use',
    title: 'Đại từ và liên kết ý',
    rules: [
      [
        'Chủ ngữ và tân ngữ',
        'they + V • V / giới từ + them',
        'Tìm danh từ được nhắc lại rồi xét vị trí ngữ pháp. It dùng cho vật, sự việc hoặc ý đã nêu.',
        'The patients arrived. [They] saw a doctor who examined [them].',
      ],
      [
        'Quyền sở hữu',
        'my + N ↔ mine • their + N ↔ theirs',
        'Tính từ sở hữu đứng trước danh từ. Đại từ sở hữu thay trọn cụm để tránh lặp lại.',
        'Your eyesight is better than [mine].',
      ],
      [
        'Số ít và số nhiều',
        'this / that ↔ these / those',
        'Từ chỉ định phải phù hợp về số. Dùng those of để so sánh hai nhóm tương ứng.',
        'My results differ from [those of] my teammates.',
      ],
      [
        'Nhắc lại cả một ý',
        'This + danh từ khái quát • such + (a/an) + N',
        'Gọi tên ý trước bằng this change, this trend hoặc such measures để người đọc khỏi đoán đại từ đang chỉ điều gì.',
        'Fewer children walk to school. [This trend] affects their fitness.',
        true,
      ],
    ],
    tip: 'Khi soát bài Writing, thử thay mỗi it hoặc they bằng danh từ gốc. Nếu có hai cách hiểu, viết lại cụm danh từ cụ thể.',
    drills: [
      {
        title: 'Chọn từ quy chiếu',
        questions: [
          gap(
            'You should exercise regularly to maintain {your} fitness.',
            'Trước fitness cần tính từ sở hữu.',
            'yours/your',
          ),
          gap(
            'Runners build up {their} stamina for marathons.',
            'Runners là chủ ngữ số nhiều.',
            'its/their',
          ),
          gap(
            'Heart disease is serious. {It} can affect people of any age.',
            'Heart disease là một bệnh, số ít.',
            'They/It',
          ),
        ],
      },
      {
        title: 'Sức khỏe · Thay cụm lặp bằng đại từ',
        questions: [
          gap('My eyes are stronger than {yours}. (your eyes)', 'Yours thay toàn bộ your eyes.'),
          gap(
            'Parents should teach children to cook and encourage {them} to practise. (children)',
            'Sau encourage cần đại từ tân ngữ.',
          ),
          gap(
            'The habits of teenagers differ from {those} of adults. (the habits)',
            'Those thay cho habits số nhiều.',
          ),
        ],
      },
    ],
  },
  {
    id: 17,
    topic: 'Fashion',
    focus: 'Paragraph and text organization',
    title: 'Tổ chức đoạn và văn bản',
    rules: [
      [
        'Một đoạn, một ý chính',
        'topic sentence → supporting details',
        'Câu chủ đề giới hạn phạm vi của đoạn. Các câu sau cùng làm rõ nhận định đó.',
        '[Youth culture transformed fashion] in the 1960s.',
      ],
      [
        'Từ khái quát đến cụ thể',
        'claim → explanation → example',
        'Giải thích cơ chế trước khi đưa minh họa. Ví dụ cần hỗ trợ đúng luận điểm.',
        'Music shaped clothing choices. [For example], fans copied their favourite singers.',
      ],
      [
        'Chọn cách triển khai',
        'thời gian • so sánh • nguyên nhân → hệ quả',
        'Văn bản về biến đổi thường đi theo thời gian. Với hai nhóm, đặt chúng cạnh nhau theo cùng tiêu chí.',
        '[While] one group valued comfort, [the other] favoured elegance.',
      ],
      [
        'Nhận diện mục đích đoạn',
        'problem → solution → evaluation',
        'Tìm vấn đề, cách xử lý và đánh giá hiệu quả. Tiêu đề tốt bao trùm vai trò của cả đoạn.',
        'Discarded clothing creates waste. [One solution] is a repair service.',
        true,
      ],
    ],
    tip: 'Khi ghép tiêu đề, tự viết ý chính bằng vài từ trước khi nhìn đáp án. Một tên riêng hoặc ví dụ trùng từ dễ khiến bạn chọn quá hẹp.',
    drills: [
      {
        title: 'Xác định chức năng ba câu liên tiếp về thập niên 1960',
        questions: [
          gap(
            '“Western fashion changed dramatically during the 1960s.” → {Ý chính}',
            'Câu bao quát sự thay đổi của cả thời kỳ.',
            'Ví dụ/Ý chính/Giải pháp',
          ),
          gap(
            '“Much of this change was due to pop music.” → {Nguyên nhân}',
            'Due to dẫn vào yếu tố gây thay đổi.',
            'Nguyên nhân/Kết quả/Giải pháp',
          ),
          gap(
            '“Fans, for instance, copied the clothes of pop stars.” → {Ví dụ}',
            'For instance giới thiệu một biểu hiện cụ thể.',
            'Kết luận/Ví dụ/Ý chính',
          ),
        ],
      },
      {
        title: 'Chọn cụm nối để hoàn chỉnh mạch đoạn',
        questions: [
          gap(
            'Clothing waste has grown. {One solution} is to repair old garments.',
            'Repair là cách xử lý vấn đề rác thải.',
            'One solution/One cause',
          ),
          gap(
            'First, cotton is picked. {Next}, it is spun into yarn.',
            'Hai bước trong một quy trình.',
            'In contrast/Next',
          ),
          gap(
            'Demand rose sharply. {As a result}, factories increased output.',
            'Tăng sản lượng là hệ quả của nhu cầu cao.',
            'As a result/For example',
          ),
        ],
      },
    ],
  },
  {
    id: 18,
    topic: 'Film and entertainment',
    focus: 'The passive',
    title: 'Câu bị động',
    rules: [
      [
        'Đổi trọng tâm',
        'O → S + be + V3 (+ by + tác nhân)',
        'Đưa đối tượng chịu tác động lên đầu câu. Lược người thực hiện khi không rõ hoặc không quan trọng.',
        'They shot the film in May. → The film [was shot] in May.',
      ],
      [
        'Giữ thì gốc',
        'is being + V3 • has been + V3',
        'Thì và thể nằm trên be. Being chỉ quá trình đang diễn ra, been đứng sau have hoặc has.',
        'The final scene [is being edited].',
      ],
      [
        'Sau động từ khuyết thiếu',
        'modal + be + V3',
        'Giữ modal để không mất mức độ cần thiết, khả năng hay lời khuyên.',
        'The ending [should be changed].',
      ],
      [
        'Tường thuật khách quan',
        'It is said that ... • S + is said to V / to have V3',
        'Dùng khi nguồn nhận định chung chung. Dùng to have V3 nếu hành động đã xảy ra trước lời tường thuật.',
        'The film [is believed to have won] three prizes.',
        true,
      ],
    ],
    tip: 'Trong Speaking Part 2, dùng bị động cho bối cảnh, đạo diễn và địa điểm quay. Trở lại chủ động khi kể cảm xúc cá nhân.',
    drills: [
      {
        title: 'Chọn thể bị động',
        questions: [
          gap(
            'The film {was directed} by a local artist last year.',
            'Last year yêu cầu quá khứ đơn.',
            'is directed/was directed',
          ),
          gap(
            'The scenes {are being edited} right now.',
            'Scenes số nhiều, quá trình đang diễn ra.',
            'are being edited/are been edited',
          ),
          gap(
            'The play should {be avoided}.',
            'Sau should dùng be + V3.',
            'be avoided/been avoided',
          ),
        ],
      },
      {
        title: 'Đổi sang bị động · Giữ nguyên thì',
        questions: [
          gap(
            'They have released a trailer. → A trailer {has been released}.',
            'A trailer là số ít. Hiện tại hoàn thành bị động dùng has been.',
          ),
          gap(
            'They filmed the scenes in Hanoi. → The scenes {were filmed} in Hanoi.',
            'Quá khứ đơn với chủ ngữ số nhiều.',
          ),
          gap(
            'People say the director won. → The director is said {to have won}.',
            'Thời điểm thắng xảy ra trước nhận định hiện tại.',
          ),
        ],
      },
    ],
  },
  {
    id: 19,
    topic: 'Wildlife',
    focus: 'Relative clauses',
    title: 'Mệnh đề quan hệ',
    rules: [
      [
        'Xác định đối tượng',
        'N + who / which / that + mệnh đề',
        'Mệnh đề cần thiết để biết đang nói đến ai hay vật nào. Không đặt dấu phẩy tách khỏi danh từ.',
        'Animals [that live in the wild] need space.',
      ],
      [
        'Thêm thông tin',
        'N, who / which ... , + V',
        'Đối tượng đã rõ. Đặt thông tin phụ giữa hai dấu phẩy nếu nằm giữa câu. Không dùng that ở đây.',
        'Penguins, [which have dense feathers], can survive the cold.',
      ],
      [
        'Sở hữu và địa điểm',
        'whose + N • where + S + V • when + S + V',
        'Whose chỉ quan hệ sở hữu. Where thay cho giới từ chỉ nơi chốn và which. When dùng với thời gian.',
        'This is the forest [where the birds nest].',
      ],
      [
        'Lược đại từ khi làm tân ngữ',
        'the animal (that) we saw ↔ the animal that escaped',
        'Chỉ lược đại từ làm tân ngữ trong mệnh đề xác định. Giữ lại nếu đại từ là chủ ngữ của động từ.',
        'The owl [we saw] was hunting.',
        true,
      ],
    ],
    tip: 'Khi nghe để ghi nhãn sơ đồ, tìm danh từ chính sau which is hoặc that are. Chép cụm từ cần thiết trong giới hạn đề bài.',
    drills: [
      {
        title: 'Chọn đại từ quan hệ',
        questions: [
          gap(
            'The group {whose} proposal was rejected appealed.',
            'Proposal thuộc về group.',
            'whose/which',
          ),
          gap(
            'The rainforest, {which} shelters rare birds, is shrinking.',
            'Sau dấu phẩy không dùng that.',
            'that/which',
          ),
          gap(
            'This is the area {where} the owls hunt.',
            'The owls hunt in this area nên dùng where.',
            'which/where',
          ),
        ],
      },
      {
        title: 'Gộp câu · Điền đại từ hoặc dấu phẩy',
        questions: [
          gap(
            'The scientist {who|that} studies whales is here.',
            'Đại từ làm chủ ngữ chỉ người nên cần giữ lại.',
          ),
          gap(
            'The animals {which|that} we rescued are safe. (viết đại từ chỉ vật)',
            'Which hoặc that làm tân ngữ, có thể lược khi không được yêu cầu điền.',
          ),
          gap(
            'The Amazon, which crosses Brazil{,} supports many species. (dấu câu)',
            'Đóng phần bổ sung bằng dấu phẩy thứ hai.',
          ),
        ],
      },
    ],
  },
  {
    id: 20,
    topic: 'Men and women',
    focus: 'Noun phrases',
    title: 'Cụm danh từ',
    rules: [
      [
        'Danh từ trung tâm',
        'từ hạn định / lượng từ + (tính từ) + N',
        'Tìm từ gọi tên đối tượng chính trước. Từ này quyết định cách chia động từ nếu cụm làm chủ ngữ.',
        '[The recent increase] in salaries is encouraging.',
      ],
      [
        'Phía trước danh từ',
        'many + adj + N • the + N bổ nghĩa + N',
        'Thêm lượng, đặc điểm hoặc loại. Danh từ bổ nghĩa thường ở dạng số ít như employment figures.',
        '[Many skilled workers] need flexible hours.',
      ],
      [
        'Phía sau danh từ',
        'N + giới từ + cụm danh từ',
        'Chọn giới từ theo nghĩa. Dùng rise in cho đại lượng tăng và rise of cho độ lớn thay đổi.',
        'There was [a rise of 10% in employment].',
      ],
      [
        'Kết hợp nhiều tầng',
        'N + cụm giới từ + mệnh đề quan hệ',
        'Đặt mệnh đề sát danh từ nó mô tả. Tách câu nếu người đọc khó xác định thành phần được bổ nghĩa.',
        'The number of [parents who work remotely] has grown.',
        true,
      ],
    ],
    tip: 'Khi lập dàn ý về gia đình và nghề nghiệp, thử biến một ý dài thành cụm như access to affordable childcare. Sau đó kiểm tra danh từ nào điều khiển động từ.',
    drills: [
      {
        title: 'Phân tích cụm “The latest statistics on gender equality”',
        questions: [
          gap(
            '“The” → {Từ hạn định}',
            'The xác định cụm danh từ phía sau.',
            'Từ hạn định/Tính từ/Danh từ',
          ),
          gap(
            'Từ trung tâm → {statistics}',
            'Statistics là thứ đang được nói tới.',
            'latest/statistics/equality',
          ),
          gap(
            '“On gender equality” → {Cụm giới từ}',
            'On giới thiệu chủ đề của số liệu.',
            'Cụm giới từ/Mệnh đề quan hệ',
          ),
        ],
      },
      {
        title: 'Việc làm và gia đình · Hoàn thành câu',
        questions: [
          gap(
            'The number of female graduates {has} (have, hiện tại đơn) increased.',
            'The number là trung tâm số ít.',
          ),
          gap(
            'There was a rise {in} the proportion of working parents. (in / of)',
            'Proportion là đại lượng thay đổi.',
          ),
          gap(
            'Many {highly skilled workers} need childcare. (workers / skilled / highly)',
            'Highly bổ nghĩa cho skilled, cả cụm đứng trước workers.',
          ),
        ],
      },
    ],
  },
]
