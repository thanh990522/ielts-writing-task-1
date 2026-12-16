import { seminar, concept as g, gap, write as w } from './schema.ts'

export const planning = [
  seminar(
    'Bản đồ bài luận trong 40 phút',
    g(
      'Từ đề bài đến bài luận',
      '5 phút lập ý + 5 phút mở bài + 20 phút thân bài + 5 phút kết + 5 phút soát',
      'Should schools teach budgeting? → Yes, because pupils need to make spending decisions before they leave school.',
      [
        'Đọc yêu cầu',
        'Writing có 60 phút. Task 2 chiếm hai phần ba trọng số. Dành khoảng 40 phút để viết ít nhất 250 từ bằng tiếng Anh.',
      ],
      [
        'Chia đoạn',
        'Thử bố cục bốn đoạn. Mở bài trả lời câu hỏi, hai đoạn thân bài giải thích, kết luận chốt câu trả lời. Số câu có thể linh hoạt.',
      ],
      [
        'Viết thành văn',
        'Dùng câu trọn vẹn và xuống dòng khi chuyển đoạn. Chỉ dùng gạch đầu dòng trong bản nháp.',
      ],
    ),
    gap(
      'Task 2 requires at least ___ words.',
      '250',
      '250 là mức tối thiểu. Đừng thêm câu lặp lại chỉ để tăng số từ.',
    ),
    g(
      'Đọc bài qua bốn tiêu chí',
      'Trả lời đủ → nối ý rõ → dùng từ đúng → kiểm tra câu',
      'Schools should teach pupils to budget. By planning a week of lunches, pupils learn to set aside money for essentials.',
      [
        'Task Response',
        'Trả lời từng phần. Dùng lý do và tình huống cụ thể để người đọc kiểm chứng lập luận.',
      ],
      [
        'Coherence & Cohesion',
        'Sắp xếp ý theo trình tự. Mỗi đoạn có trọng tâm, các câu liên kết bằng nghĩa và từ quy chiếu.',
      ],
      ['Lexical Resource', 'Chọn từ chính xác và kết hợp tự nhiên, chẳng hạn set aside money.'],
      [
        'Grammatical Range & Accuracy',
        'Phối hợp câu đơn với câu phức có kiểm soát. Kiểm tra chia động từ, mạo từ và dấu câu.',
      ],
    ),
    'Đọc lại ví dụ. Câu đầu nêu chính sách, câu sau cho thấy học sinh sẽ làm gì.',
    w(
      'Trả lời bằng một câu có lý do. Should teenagers learn to cook at school?',
      'Schools should teach teenagers to cook because this helps them prepare affordable meals.',
      'Động từ should trực tiếp trả lời đề. Because mở ra lợi ích cụ thể.',
      'cook|cooking|meals;school|class',
    ),
    w(
      'Viết lại theo văn phong học thuật. Kids can’t deal with money and stuff.',
      'Many children struggle to manage their spending.',
      'Many thu hẹp nhận định. Manage their spending diễn đạt rõ kỹ năng còn thiếu.',
      'children|pupils|students;spending|money|budget',
    ),
    w(
      'Viết một câu giải thích vì sao thực hành lập ngân sách hữu ích với người sắp sống xa nhà.',
      'Students who plan a monthly budget are less likely to spend their rent money on entertainment.',
      'Mệnh đề quan hệ xác định đúng đối tượng và kết quả quan sát được.',
      'budget|spending|money',
    ),
    w(
      'Nêu quan điểm và một ví dụ cụ thể trong hai câu. Should teenagers learn first aid?',
      'Teenagers should receive basic first aid training. For instance, a pupil who recognises the signs of heat exhaustion can get help for a teammate during a match.',
      'Tình huống trận đấu minh họa trực tiếp kỹ năng sơ cứu.',
      'first aid|emergency',
    ),
  ),
  seminar(
    'Tách bối cảnh, nhận định và mệnh lệnh',
    g(
      'Ba lớp của một đề',
      'Background → opinion → instruction',
      'Cities are growing. Some believe that cars should be banned in city centres. To what extent do you agree?',
      [
        'Bối cảnh',
        'Cities are growing đặt tình huống. Viết về nguyên nhân đô thị hóa sẽ đưa bài ra ngoài đề.',
      ],
      ['Nhận định', 'Khoanh cả hành động và giới hạn. Đề nói cấm ô tô tại trung tâm thành phố.'],
      [
        'Mệnh lệnh',
        'To what extent yêu cầu đánh giá mức độ đồng ý với lệnh cấm. Có thể đồng ý kèm điều kiện.',
      ],
    ),
    gap(
      'Điền từ còn thiếu trong câu hỏi về mức độ. To what ___ do you agree or disagree?',
      'extent',
      'Extent chỉ mức độ. Một câu trả lời có điều kiện cần nêu rõ điều kiện đó.',
    ),
    g(
      'Đặt câu hỏi trọng tâm',
      'Chủ đề + đối tượng + giới hạn + điều phải trả lời',
      'Governments should spend more on public services than on the arts. → Should public services take priority over the arts in government budgets?',
      ['Chủ đề', 'Gói đề vào một cụm, chẳng hạn government spending.'],
      [
        'Giới hạn',
        'Giữ nguyên hai khoản chi và quan hệ more … than. Không biến ưu tiên thành cắt hết ngân sách.',
      ],
      [
        'Tự hỏi',
        'Đổi câu nhận định thành câu hỏi ngắn. Nếu câu trả lời không giải quyết đề gốc, kiểm tra lại từ chỉ mức độ.',
      ],
    ),
    'Chú ý all, only, best và more than. Chỉ một từ cũng có thể thay đổi điều cần chứng minh.',
    w(
      'Đổi thành câu hỏi Yes/No, giữ từ only. Only parents should teach children about money.',
      'Should only parents teach children about money?',
      'Đưa should lên trước only parents, giữ ý độc quyền.',
      'only;parents;money|finance',
    ),
    w(
      'Viết lại câu hỏi ngắn, giữ phạm vi tuổi. Is a part-time job the best way for teenagers to learn responsibility?',
      'Do teenagers learn responsibility best through part-time work?',
      'Best đòi hỏi so sánh với ít nhất một cách khác.',
      'best|most effective;teenagers|adolescents;responsibility',
    ),
    w(
      'Đặt câu hỏi trọng tâm cho ý kiến sau. All university students should do unpaid community work.',
      'Should every university student be required to do unpaid community work?',
      'Every bảo toàn nghĩa của all. Unpaid phân biệt hoạt động này với việc làm thêm.',
      'unpaid|voluntary;university|college;all|every',
    ),
    w(
      'Trả lời đúng phạm vi bằng một câu. Should governments fund local museums instead of building new sports centres?',
      'I would prioritise local museums over new sports centres in towns that already have adequate sports facilities.',
      'Câu so sánh trực tiếp hai khoản đầu tư và giới hạn bối cảnh.',
      'museum|museums;sports|sport',
    ),
  ),
  seminar(
    'Tìm ý bằng câu hỏi Why và How',
    g(
      'Từ nhận định tới chuỗi nguyên nhân',
      'Ý tưởng → vì sao → điều gì xảy ra → ai hưởng lợi',
      'Shorter working hours → more time at home → shared meals → closer family relationships.',
      [
        'Động não',
        'Ghi nhanh các góc nhìn về thời gian, tiền bạc và quan hệ xã hội. Chưa cần viết câu hoàn chỉnh.',
      ],
      [
        'Hỏi tiếp',
        'Với mỗi lợi ích, hỏi vì sao nó xảy ra. Thêm một bước trung gian nếu kết quả xuất hiện quá đột ngột.',
      ],
      [
        'Chọn lọc',
        'Ưu tiên ý có thể giải thích bằng từ quen thuộc và minh họa bằng một tình huống.',
      ],
    ),
    gap(
      'Điền because hoặc therefore. Workers have time to cook ___ they leave the office earlier.',
      'because',
      'Mệnh đề sau giải thích nguyên nhân. Therefore giới thiệu kết quả.',
    ),
    g(
      'Đổi góc nhìn để tìm ý thứ hai',
      'Cá nhân ↔ cộng đồng · trước mắt ↔ lâu dài',
      'A shorter week may reduce fatigue. Employers, however, may need extra staff to cover evening shifts.',
      ['Ai chịu tác động?', 'Xét cùng một thay đổi từ phía người lao động và người quản lý.'],
      [
        'Khi nào?',
        'So sánh chi phí thuê thêm người ngay với lợi ích dài hạn do ít nhân viên nghỉ việc.',
      ],
      [
        'Có trùng ý?',
        'More rest và less fatigue có thể chung một đoạn. Chi phí bố trí ca làm đáng được phân tích riêng.',
      ],
    ),
    'Thử thay người chịu tác động trước khi đổi chủ đề.',
    w(
      'Nối thành một câu nhân quả. Cheaper buses → fewer car journeys → cleaner air.',
      'Cheaper bus fares may encourage commuters to leave their cars at home, reducing air pollution.',
      'Giảm chuyến đi ô tô là mắt xích giải thích tác động môi trường.',
      'bus|buses;cars|car;pollution|air|emissions',
    ),
    w(
      'Thêm một tác động lên doanh nghiệp khi nhân viên làm việc tại nhà.',
      'Employers can rent smaller offices if fewer employees need a desk every day.',
      'Điều kiện giải thích vì sao có thể giảm diện tích thuê.',
      'employers|companies|businesses|firms',
    ),
    w(
      'Vì sao học trực tuyến giúp người ở vùng xa tiếp cận đại học? Viết một câu có cơ chế cụ thể.',
      'Remote students can attend university lectures online without having to move to an expensive city.',
      'Chi phí chuyển nơi ở giúp cụ thể hóa rào cản tiếp cận.',
      'online|remote|distance;university|lectures|college',
    ),
    w(
      'Viết hai câu về tác động trước mắt và lâu dài của việc trồng cây trong thành phố.',
      'Planting trees initially requires cities to pay for seedlings and maintenance. Over time, the shade can lower demand for air conditioning in nearby buildings.',
      'Hai mốc thời gian phân biệt chi phí với lợi ích.',
      'trees|planting;cost|pay|requires|investment',
    ),
  ),
  seminar(
    'Lập dàn ý cho hai đoạn thân bài',
    g(
      'Chọn trục chia đoạn',
      'Câu hỏi → nhiệm vụ đoạn 1 → nhiệm vụ đoạn 2',
      'Why do graduates leave rural areas? What could help them stay? → Limited career paths → Local training and promotion.',
      [
        'Một quan điểm',
        'Chọn hai lý do độc lập cùng bảo vệ câu trả lời. Có thể dành một phần để xử lý ý kiến đối lập.',
      ],
      [
        'Hai phía',
        'Dành không gian cho từng phía. Nếu đề yêu cầu ý kiến riêng, để người đọc thấy cách bạn đánh giá chúng.',
      ],
      [
        'Hai câu hỏi',
        'Ghi câu trả lời ngắn bên cạnh từng dấu hỏi. Kiểm tra rằng mỗi đoạn có nhiệm vụ riêng.',
      ],
    ),
    gap(
      'Điền causes hoặc solutions. What can local authorities do to retain graduates? This question asks for ___.',
      'solutions',
      'What can … do yêu cầu hành động khả thi.',
    ),
    g(
      'Kiểm tra dàn ý trước khi viết',
      'Luận điểm + giải thích + minh họa',
      'Limited careers → no senior roles → a nurse moves to a city for specialist training.',
      [
        'Mỗi đoạn một dòng',
        'Viết cụm từ cho ý chính, thêm how hoặc why, chốt bằng ví dụ có người và hành động.',
      ],
      [
        'Đọc dọc',
        'Đặt hai câu chủ đề cạnh nhau. Chúng có bao quát đủ các yêu cầu và nhất quán với quan điểm không?',
      ],
      [
        'Đọc ngang',
        'Mỗi chi tiết phải giải thích đúng câu chủ đề. Bỏ chi tiết nào cần một đề bài khác mới có nghĩa.',
      ],
    ),
    'Đặt giải pháp bên cạnh nguyên nhân. Nếu không giải thích được tác dụng của nó, hãy đổi giải pháp.',
    w(
      'Viết câu chủ đề cho nguyên nhân người trẻ rời quê vì ít việc chuyên môn.',
      'A shortage of skilled jobs drives many young adults away from rural areas.',
      'Câu chủ đề nêu nguyên nhân và hành vi cần giải thích.',
      'jobs|work|employment;rural|villages|countryside',
    ),
    w(
      'Viết câu chủ đề cho giải pháp tương ứng với thiếu việc làm chuyên môn ở nông thôn.',
      'Local councils could attract skilled jobs by offering tax relief to firms that open rural offices.',
      'Ưu đãi gắn với việc mở văn phòng, tạo cơ hội nghề nghiệp.',
      'councils|government|authorities;work|jobs|employment|firms',
    ),
    w(
      'Viết hai câu chủ đề để ủng hộ việc học nhạc ở trường, lần lượt về tập trung và hợp tác.',
      'Learning an instrument helps children concentrate for longer. Playing in a school orchestra also teaches pupils to coordinate their efforts.',
      'Hai câu phát triển hai lợi ích độc lập và đều hướng về giáo dục âm nhạc.',
      'focus|concentrate|attention;coordinate|teamwork|cooperate|collaborate',
    ),
    w(
      'Viết hai câu định hướng cho hai đoạn. Why is city housing expensive? How can local governments help?',
      'A shortage of affordable homes near workplaces pushes rents up. City councils can ease this pressure by converting unused offices into flats.',
      'Đề hỏi vì sao và bằng cách nào. Tăng nguồn cung giải quyết nguyên nhân vừa nêu.',
      'homes|housing|rents;councils|government|authorities',
      true,
    ),
  ),
]

export const openings = [
  seminar(
    'Paraphrase bằng cụm từ chính xác',
    g(
      'Đổi từ có kiểm soát',
      'Đọc cả cụm → đổi một phần → so nghĩa',
      'Many people believe that public parks improve urban life. → Many people argue that public parks make cities more pleasant places to live.',
      [
        'Giữ điểm neo',
        'Giữ nguyên từ chuyên biệt nếu cách thay kém chính xác. Public parks có thể xuất hiện ở cả hai câu.',
      ],
      [
        'Đổi theo cụm',
        'Thay improve urban life bằng make cities more pleasant places to live. Đọc lại cả cụm để kiểm tra kết hợp từ.',
      ],
      [
        'So phạm vi',
        'Many khác most, can khác will. Kiểm tra chủ thể và mức chắc chắn sau khi viết.',
      ],
    ),
    gap(
      'Giữ mức độ khả năng. Technology can help learners. → Digital tools ___ support students.',
      'can',
      'Can hoặc may giữ mức độ khả năng. Will mạnh hơn.',
      'may',
      'could',
    ),
    g(
      'Từ thông dụng và từ học thuật',
      'make progress · pose a threat · address a problem',
      'Pollution is a big problem for wildlife. → Pollution poses a serious threat to wildlife.',
      [
        'Danh từ',
        'Thay thing hoặc stuff bằng danh từ chỉ đúng sự vật, chẳng hạn equipment, evidence, policy.',
      ],
      [
        'Động từ',
        'Chọn động từ hợp danh từ. Address a problem là xử lý, solve a problem là giải quyết được vấn đề.',
      ],
      ['Độ mạnh', 'Dùng significant khi tác động đáng kể. Dùng slight khi chênh lệch nhỏ.'],
    ),
    'Không cần đổi mọi từ. Ưu tiên một cụm chính xác hơn ba từ thay thế thiếu tự nhiên.',
    w(
      'Viết lại với pose a threat. Deforestation puts many species at risk.',
      'Deforestation poses a threat to many species.',
      'Chủ ngữ không đếm được nên dùng poses.',
      'poses|pose;threat;species',
    ),
    w(
      'Thay things bằng danh từ cụ thể. Schools should buy things such as laptops and projectors.',
      'Schools should invest in equipment such as laptops and projectors.',
      'Equipment là danh từ không đếm được.',
      'equipment|devices|technology',
    ),
    w(
      'Viết lại, giữ many và nghĩa khả năng. Many parents think video games can harm children.',
      'Many parents believe that playing video games may be harmful to children.',
      'May giữ sắc thái khả năng. Harmful đi với to.',
      'many;may|can|could;games|gaming',
    ),
    w(
      'Diễn đạt học thuật hơn. The city needs to do something about the lack of cheap homes.',
      'The city needs to address the shortage of affordable housing.',
      'Affordable housing là cụm tự nhiên cho nhà ở vừa túi tiền.',
      'housing|homes;affordable|low cost',
    ),
  ),
  seminar(
    'Đổi từ loại và chuyển câu bị động',
    g(
      'Đổi trọng tâm câu',
      'S + V + O → O + be + V3 + by S',
      'Local authorities should protect historic buildings. → Historic buildings should be protected by local authorities.',
      ['Chọn tân ngữ', 'Đưa đối tượng nhận hành động lên đầu khi muốn nhấn mạnh nó.'],
      [
        'Giữ thì',
        'Sau should, can, must dùng be và quá khứ phân từ. Với hiện tại đơn, chia is hoặc are.',
      ],
      [
        'Giữ người thực hiện',
        'Khi câu hỏi yêu cầu ai chịu trách nhiệm, giữ by parents hoặc by governments.',
      ],
    ),
    gap(
      'Complete the passive. Historic buildings should ___ protected by local authorities.',
      'be',
      'Should + be + quá khứ phân từ tạo câu bị động với động từ khuyết thiếu.',
    ),
    g(
      'Danh từ hóa một hành động',
      'V + O ↔ the + noun + of + O',
      'When cities expand rapidly, farmland disappears. → The rapid expansion of cities reduces the area available for farming.',
      ['Tìm động từ', 'Expand chuyển thành expansion. Protect chuyển thành protection.'],
      ['Đổi từ bổ nghĩa', 'Rapidly bổ nghĩa cho động từ. Rapid bổ nghĩa cho danh từ expansion.'],
      ['Chia động từ mới', 'Danh từ trung tâm expansion là số ít dù cities đứng gần động từ hơn.'],
    ),
    'Đọc câu từ chủ ngữ đến động từ. Tránh xếp nhiều cụm of khiến người đọc khó theo dõi.',
    w(
      'Chuyển sang bị động. Schools must teach practical skills.',
      'Practical skills must be taught by schools.',
      'Teach có quá khứ phân từ taught.',
      'must be taught;skills',
    ),
    w(
      'Dùng danh từ development. Technology develops rapidly and changes how we work.',
      'The rapid development of technology changes how we work.',
      'Development là danh từ chính, changes chia số ít.',
      'development;technology',
    ),
    w(
      'Viết lại bằng bị động, giữ tác nhân. Governments should fund public libraries.',
      'Public libraries should be funded by governments.',
      'Người cấp kinh phí là trọng tâm của tranh luận nên giữ by governments.',
      'libraries;should be funded;governments',
    ),
    w(
      'Bắt đầu bằng The introduction. When schools introduce free lunches, attendance often improves.',
      'The introduction of free school lunches often improves attendance.',
      'Introduction giữ nội dung hành động. Often duy trì tần suất.',
      'introduction;lunches;attendance',
      true,
    ),
  ),
  seminar(
    'Viết thesis thể hiện lập trường',
    g(
      'Trả lời đúng mức độ',
      'I agree that … because … · I agree only when …',
      'I support unpaid community service in schools provided that pupils can choose a project that interests them.',
      [
        'Đồng ý rõ',
        'Nêu đúng đề xuất và lý do. Tránh chỉ viết I agree with this statement khi người đọc chưa biết this là gì.',
      ],
      [
        'Đồng ý có điều kiện',
        'Chỉ rõ điều kiện hoặc phạm vi ngoại lệ. Dành thân bài để giải thích ranh giới đó.',
      ],
      [
        'Không đồng ý',
        'Nêu điểm bị bác bỏ. Phản đối bắt buộc hoạt động có thể đi cùng ủng hộ hoạt động tự nguyện.',
      ],
    ),
    gap(
      'Điền từ còn thiếu để nêu điều kiện. I support the policy provided ___ pupils have a choice.',
      'that',
      'Provided that mở đầu điều kiện.',
    ),
    {
      ...g(
        'Giữ lập trường khi nhượng bộ',
        'Although + lý lẽ đối lập, I believe + quan điểm chính',
        'Although university prepares people for certain professions, I believe apprenticeships are a better route into skilled trades.',
        ['Nhận một phần', 'Chọn một lý lẽ đối lập có thật, ví dụ bằng cấp cần cho y khoa.'],
        ['Giới hạn', 'Chỉ ra nơi lý lẽ ấy yếu hơn, ví dụ đào tạo nghề thực hành.'],
        [
          'Chốt hướng',
          'Đặt đánh giá chính trong mệnh đề độc lập. Kiểm tra xem kết luận có lặp đúng mức độ ấy.',
        ],
      ),
      advanced: true,
    },
    'Vế Although là điều bạn thừa nhận. Mệnh đề chính mới cho biết bạn đứng ở đâu.',
    w(
      'Viết thesis phản đối việc bắt buộc tất cả sinh viên làm tình nguyện.',
      'I oppose compulsory volunteering because students with paid jobs may have little time to spare.',
      'Phản đối yêu cầu bắt buộc, lý do gắn với hoàn cảnh cụ thể.',
      'volunteering|community service;compulsory|mandatory|required|force',
    ),
    w(
      'Dùng although để thừa nhận ích lợi của bằng cấp nhưng ưu tiên kinh nghiệm khi tuyển đầu bếp.',
      'Although qualifications show formal training, I would give more weight to experience when hiring a chef.',
      'Hai tiêu chí cùng hướng tới một quyết định.',
      'although;experience;chef|chefs|cooks',
      true,
    ),
    w(
      'Trả lời bằng một câu có điều kiện. Should children be allowed to use tablets in class?',
      'Children should be allowed to use tablets in class only when a teacher sets a specific learning task.',
      'Only when thu hẹp phạm vi đồng ý.',
      'tablets;when|if|provided|unless',
    ),
    w(
      'Bác bỏ từ only trong ý kiến Only universities can prepare people for a successful career.',
      'I disagree that university is the only route to career success, as apprenticeships also equip people with valuable skills.',
      'Đưa ra một con đường khác đủ để bác bỏ sự độc quyền.',
      'university|universities;apprenticeships|training|experience|alternatives',
      true,
    ),
  ),
  seminar(
    'Ghép mở bài theo yêu cầu đề',
    g(
      'Hai câu có hai nhiệm vụ',
      'Paraphrase + thesis hoặc hướng trả lời',
      'Some families prefer city life, while others favour the countryside. In my view, rural areas are better for young children because they offer more space to play.',
      [
        'Câu dẫn',
        'Viết lại vấn đề cụ thể của đề. Bỏ câu dẫn chung như Since the beginning of time.',
      ],
      [
        'Câu định hướng',
        'Cho biết bạn sẽ bảo vệ quan điểm nào hoặc xử lý những phần nào của câu hỏi.',
      ],
      ['Phần để dành', 'Chi tiết ví dụ, các bước giải thích và phản biện thuộc thân bài.'],
    ),
    gap(
      'Điền while hoặc because để nối hai lựa chọn đối lập. Some favour cities, ___ others prefer villages.',
      'while',
      'While giới thiệu phía đối lập. Whereas cũng phù hợp.',
      'whereas',
    ),
    g(
      'Chọn câu thứ hai theo động từ đề',
      'Discuss → hai phía · Why + how → nguyên nhân và cách xử lý',
      'Young adults often struggle to manage their money. Limited financial education contributes to this problem, which schools could address through practical budgeting lessons.',
      [
        'Discuss both views',
        'Nêu đủ hai phía trong câu dẫn. Khi đề yêu cầu your opinion, cho biết bạn nghiêng về bên nào.',
      ],
      [
        'Causes and solutions',
        'Giới thiệu một nguyên nhân cùng hướng khắc phục có quan hệ trực tiếp.',
      ],
      ['Two-part question', 'Thử tóm tắt hai câu trả lời ngắn trong một câu ghép.'],
    ),
    'Gạch dưới mỗi yêu cầu rồi tìm vị trí tương ứng của nó trong hai câu mở bài.',
    w(
      'Viết câu dẫn cho hai phía. Some people support free university education. Others want students to pay.',
      'People disagree over whether higher education should be free or funded by students themselves.',
      'Whether … or giữ hai lựa chọn song song.',
      'free;students;pay|funded|fees',
    ),
    w(
      'Viết câu thứ hai nêu nguyên nhân tắc đường và một giải pháp.',
      'A lack of reliable buses encourages people to drive, so cities should improve bus services.',
      'Nguyên nhân và hành động cùng tập trung vào dịch vụ xe buýt.',
      'bus|buses;drive|cars|traffic',
    ),
    w(
      'Viết mở bài hai câu. Should children learn a foreign language at primary school? Give your opinion.',
      'The best age to start learning another language is often debated. I favour starting in primary school because frequent early exposure helps children develop confidence.',
      'Câu đầu dẫn đúng vấn đề độ tuổi, câu sau chọn mốc cụ thể.',
      'primary;language|languages',
    ),
    w(
      'Viết mở bài trả lời cả hai câu. Why do people move to cities? Is this a positive trend?',
      'Many people move to urban areas in search of better jobs. I regard this trend as broadly positive because it gives workers access to a wider range of careers.',
      'Nguyên nhân nằm ngay câu đầu, đánh giá ở câu thứ hai.',
      'cities|urban;positive|negative|beneficial|harmful',
      true,
    ),
  ),
]
