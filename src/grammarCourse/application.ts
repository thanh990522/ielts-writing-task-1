import { gap, type Question } from './model.ts'
export type Application = { title: string; tip: string; text: string; questions: Question[] }
export const applications: Record<number, Application> = {
  1: {
    title: 'Writing Task 2 · Tourism',
    tip: 'Chia động từ ở thì đơn hoặc hiện tại hoàn thành để viết đoạn về tác động của du lịch.',
    text: 'Discuss the positive and negative effects of tourism on people and the environment.',
    questions: [
      gap(
        'Over the last few decades, tourism {has improved} (improve) our understanding of endangered species.',
        'Over the last few decades nối thay đổi trong quá khứ với hiện tại.',
      ),
      gap(
        'Before mass tourism began, many societies {disregarded} (disregard) the wildlife around them.',
        'Before ... began giới hạn thời kỳ trong quá khứ.',
      ),
      gap(
        'Today, ecotourism {provides} (provide) income for local communities but also puts pressure on habitats.',
        'Ecotourism là danh từ số ít, puts ở vế sau cũng dùng hiện tại đơn.',
      ),
    ],
  },
  2: {
    title: 'Reading · A changing work–life balance',
    tip: 'Hoàn thành tóm tắt bằng cụm động từ tiếp diễn trong đoạn đọc.',
    text: 'The amount of leisure time has been increasing since the early twentieth century. Before labour-saving machines became widespread, people were spending many hours on basic household tasks. Today, young people are taking up traditional hobbies such as knitting.',
    questions: [
      gap(
        'Since the early 1900s, free time {has been increasing}.',
        'Since đi với quá trình nối quá khứ và hiện tại.',
      ),
      gap(
        'People once {were spending} long hours on domestic tasks.',
        'Bối cảnh kéo dài ở thời kỳ trước được kể ở quá khứ tiếp diễn.',
      ),
      gap(
        'Nowadays, younger generations {are taking up} old hobbies.',
        'Today trong bài tương ứng với nowadays ở câu hỏi.',
      ),
    ],
  },
  3: {
    title: 'Listening Section 2 · A model’s early years',
    tip: 'Nghe và điền tối đa ba từ. Xác định những việc xảy ra trước khi Gloria nổi tiếng.',
    text: 'Before becoming famous, Gloria had lived in a small village. She used to work in a clothes store. She had been working there for two years when an agent spotted her. By the time she was twenty-one, she had appeared on the cover of many international fashion magazines.',
    questions: [
      gap(
        'Gloria’s childhood home → a {small village}',
        'Had lived chỉ nơi ở trước khi nổi tiếng.',
      ),
      gap(
        'Time spent working in the store before discovery → {two years|2 years}',
        'Had been working nhấn mạnh thời lượng trước lúc được phát hiện.',
      ),
      gap(
        'By age 21, she had appeared on the covers of international {fashion magazines}.',
        'Had appeared giới thiệu thành tích đã đạt trước 21 tuổi.',
      ),
    ],
  },
  4: {
    title: 'Speaking Part 3 · The future of education',
    tip: 'Ghép câu hỏi với câu trả lời phù hợp. Sau đó nói lại ý của bạn bằng will hoặc going to.',
    text: 'A. The government is going to introduce compulsory tuition fees. Students are protesting about the cost.\nB. More people will have access to basic education, but a university degree may become harder to obtain.\nC. I think a lot of people will study online because courses are cheaper and more convenient.',
    questions: [
      gap(
        'How will the way people study change? → {C}',
        'C nêu dự đoán về phương thức học trực tuyến.',
        'A/B/C',
      ),
      gap(
        'What is the current debate about education? → {A}',
        'A nói về kế hoạch tăng học phí gây tranh cãi.',
        'A/B/C',
      ),
      gap(
        'Will education be accessible to everyone? → {B}',
        'B phân biệt cơ hội tiếp cận hai bậc học.',
        'A/B/C',
      ),
    ],
  },
  5: {
    title: 'Reading · Online shopping',
    tip: 'Đọc dự báo rồi chọn dạng động từ phù hợp với ý nghĩa từng mốc.',
    text: 'Browns is launching a returns service next week. Five years from now, most customers will be shopping online for holidays. By then, many travel agencies will have disappeared from shopping centres.',
    questions: [
      gap(
        'Which action has been arranged? → {Launching a returns service}',
        'Is launching đi kèm lịch đã định.',
        'Launching a returns service/Closing all travel agencies',
      ),
      gap(
        'Which phrase describes a future activity in progress? → {will be shopping}',
        'Will be + V-ing đặt người đọc vào giữa hoạt động.',
        'is launching/will have disappeared/will be shopping',
      ),
      gap(
        'What will already have happened by the five-year mark? → {Many agencies will have left shopping centres}',
        'Will have disappeared nêu kết quả, không nói mọi đại lý biến mất.',
        'Every agency will have closed/Many agencies will have left shopping centres',
      ),
    ],
  },
  6: {
    title: 'Speaking Part 2 · Family life',
    tip: 'Sắp xếp các cụm trong ngoặc rồi dùng ba câu làm khung cho phần nói.',
    text: 'Describe someone in your family who has helped you. Say who this person is, what they did and how it affected you.',
    questions: [
      gap(
        'My grandmother {has always supported me}. (supported / me / has / always)',
        'Trạng từ tần suất đứng giữa trợ động từ và phân từ.',
      ),
      gap(
        'When I was young, she {taught me English}. (me / taught / English)',
        'Sau taught có thể đặt người học trước môn học.',
      ),
      gap(
        'I still remember {how patient she was}. (she / how patient / was)',
        'Mệnh đề sau remember có chủ ngữ trước động từ.',
      ),
    ],
  },
  7: {
    title: 'Writing Task 1 · Wildlife in urban gardens',
    tip: 'Sửa riêng phần in trong ngoặc. Chú ý danh từ trung tâm khi báo cáo số liệu.',
    text: 'UK city gardens, 1980s to 2010s · Birds 2.5 → 3.5 million · Insects 2 → 4.5 million · Butterflies 4 → 2 million.',
    questions: [
      gap(
        'The graph {shows} (show) changes in three wildlife populations.',
        'Graph là một biểu đồ.',
      ),
      gap(
        'The number of butterflies {has} (have) fallen by two million.',
        'The number là số ít dù butterflies ở số nhiều.',
      ),
      gap(
        'Both birds and insects {have} (has) increased in number.',
        'Both ... and tạo chủ ngữ số nhiều.',
      ),
    ],
  },
  8: {
    title: 'Listening Section 1 · Eating habits',
    tip: 'Nghe cuộc khảo sát của Jim và hoàn thành ghi chú bằng tối đa ba từ.',
    text: 'Simon: Jim, you study biology. What do you normally eat?\nJim: I don’t eat much meat because it costs too much. I usually have vegetable-based meals for lunch and dinner.\nSimon: What do you drink?\nJim: I avoid drinks with a lot of sugar. I usually have juice or water.',
    questions: [
      gap(
        'Too expensive, so Jim doesn’t eat {much meat}.',
        'Meat là thực phẩm không đếm được trong ngữ cảnh này.',
      ),
      gap('Lunch and dinner → vegetable-based {meals}', 'Danh từ chỉ nhiều bữa ăn.'),
      gap('Usual drinks → {juice or water}', 'Ghi đủ hai lựa chọn và liên từ or.'),
    ],
  },
  9: {
    title: 'Reading · Sick leave',
    tip: 'Điền cụm từ trong bài. Kiểm tra mạo từ đã cho trước chỗ trống.',
    text: 'Up to a third of workers see occasional unjustified sick days as acceptable. Work fatigue occurs when people are bored with their jobs. Changing their attitudes may be a difficult task. Problems within the family are another common reason for absence.',
    questions: [
      gap(
        'As many as a {third} of employees accept such absences.',
        'Đề đã cho a nên chỉ cần third.',
      ),
      gap(
        'Changing attitudes could be a {difficult task}.',
        'A báo hiệu cụm danh từ đếm được số ít.',
      ),
      gap(
        'Problems within {the family} can lead to absence.',
        'Chỗ trống chưa có mạo từ. Giữ trọn cụm the family.',
      ),
    ],
  },
  10: {
    title: 'Listening Section 4 · Youth initiatives',
    tip: 'Nghe bài giảng và điền cụm dẫn dắt hoặc từ nối được dùng.',
    text: 'Firstly, volunteering schemes are cheap to run. In addition to this, they benefit whole communities. Secondly, more than twenty thousand sports clubs have appeared in England. Although the numbers are positive, the clubs are expensive to staff.',
    questions: [
      gap('{Firstly}, volunteering schemes are inexpensive.', 'Từ báo hiệu luận điểm đầu tiên.'),
      gap(
        '{In addition to this}, the benefits spread through communities.',
        'Cụm bốn từ thêm một lợi ích.',
      ),
      gap(
        '{Although} participation has grown, staffing costs remain high.',
        'Sau although là một mệnh đề nêu ý nhượng bộ.',
      ),
    ],
  },

  11: {
    title: 'Speaking Part 1 · Home town',
    tip: 'Dùng ghi chú để so sánh với Sydney. Viết cụm từ còn thiếu rồi tự nói một câu mở rộng.',
    text: 'Home town compared with Sydney · Shops close at 8 pm instead of 6 pm. Public transport is more efficient. The weather is similar.',
    questions: [
      gap(
        'Shops in my home town close {later|two hours later|2 hours later} than those in Sydney. (late)',
        '8 giờ tối muộn hơn 6 giờ hai tiếng.',
      ),
      gap(
        'Our public transport system is {more efficient} than Sydney’s. (efficient)',
        'Tính từ dài dùng more.',
      ),
      gap('We have much the {same} weather as Sydney.', 'Much the same as chỉ gần giống nhau.'),
    ],
  },
  12: {
    title: 'Writing Task 2 · Degrees of certainty',
    tip: 'Tránh khẳng định chắc chắn khi đề chỉ cho phép suy đoán. Giữ nguyên ý trong ngoặc.',
    text: 'Some people believe that tougher sentences prevent crime. What other measures could reduce crime?',
    questions: [
      gap(
        'Offenders who receive light sentences {might|could|may} reoffend. (có thể)',
        'Không có căn cứ để dùng will cho mọi trường hợp.',
      ),
      gap(
        'Schools {should|ought to} teach children about the law. (lời khuyên)',
        'Should hoặc ought to đưa ra khuyến nghị.',
      ),
      gap(
        'Young offenders {do not have to|don’t have to|need not|needn’t} go to prison if community service is an option. (không bắt buộc)',
        'Dùng phủ định của have to hoặc need khi còn lựa chọn khác.',
      ),
    ],
  },
  13: {
    title: 'Reading · Coping with the cold',
    tip: 'Đọc nhận định về cư dân châu Âu thời kỳ đầu rồi xác định ý nghĩa của từng cấu trúc.',
    text: 'Early Europeans had to protect themselves from freezing temperatures. They could make clothing from animal skins. They may have been among the first people to develop techniques that survive today.',
    questions: [
      gap(
        '“Had to protect” diễn đạt {Điều bắt buộc}',
        'Nhiệt độ tạo ra một yêu cầu sinh tồn.',
        'Điều bắt buộc/Lời khuyên/Sự nuối tiếc',
      ),
      gap(
        '“Could make” diễn đạt {Khả năng trong quá khứ}',
        'Could + V diễn tả năng lực chung thời đó.',
        'Suy đoán về hiện tại/Khả năng trong quá khứ',
      ),
      gap(
        '“May have been” diễn đạt {Giả thuyết về quá khứ}',
        'May have + V3 cho biết bằng chứng chưa đủ chắc chắn.',
        'Kết luận chắc chắn/Giả thuyết về quá khứ',
      ),
    ],
  },
  14: {
    title: 'Writing Task 2 · A global language',
    tip: 'Chia động từ để liên kết điều kiện với hệ quả. Dùng would cho kết quả giả định.',
    text: 'English has become an international language. Is this a positive or negative development?',
    questions: [
      gap(
        'If English continues to spread, more people {will share} (share, dùng will) ideas across borders.',
        'Đây là khả năng tương lai có thật.',
      ),
      gap(
        'If we had no shared language, international trade {would be} (be) more difficult.',
        'Giả định khác hiện tại nên dùng would be.',
      ),
      gap(
        'If local schools had stopped teaching regional languages, some traditions {would have disappeared} (disappear) decades ago.',
        'Decades ago buộc kết quả quay về quá khứ.',
      ),
    ],
  },
  15: {
    title: 'Speaking Part 2 · A piece of advice',
    tip: 'Thuật lại các lời nói dưới đây rồi kể bạn có làm theo lời khuyên không.',
    text: 'Describe a piece of advice someone gave you. A classmate asked, “Where did you buy your clothes?” My friend said, “Don’t worry about your appearance. You look fine.”',
    questions: [
      gap(
        "My classmate asked where I {had bought|'d bought} my clothes. (lùi thì)",
        'Quá khứ đơn chuyển thành quá khứ hoàn thành.',
      ),
      gap(
        'My friend told me {not to worry} about my appearance.',
        'Lời khuyên dạng phủ định dùng not to V.',
      ),
      gap('She said that I {looked} fine. (lùi thì)', 'Look chuyển về quá khứ đơn sau said.'),
    ],
  },
  16: {
    title: 'Listening Section 2 · Staying fit',
    tip: 'Nghe Jeanette giới thiệu cách tập luyện tại nhà. Điền đúng từ quy chiếu bạn nghe được.',
    text: 'Jeanette: Here are some ways you can improve your fitness without joining a gym. Many people want to improve their health in general. I combine strength training and exercise to maintain my fitness level. I know a couple who walk twice a week to maintain theirs.',
    questions: [
      gap('You can improve {your} fitness without joining a gym.', 'You cần your trước danh từ.'),
      gap(
        'Many people want to improve {their} health in general.',
        'Their quy chiếu về many people.',
      ),
      gap(
        'The couple walk twice a week to maintain {theirs}.',
        'Theirs thay cả cụm their fitness level.',
      ),
    ],
  },
  17: {
    title: 'Writing Task 1 · Clothing expenditure',
    tip: 'Xác định vai trò của từng đoạn khi mô tả biểu đồ chi tiêu cho quần áo.',
    text: 'A. The chart compares the proportion of annual income spent on clothing by three age groups in four countries.\nB. Overall, people aged 20–39 generally allocate the largest share of income to clothing.\nC. Spending falls with age in the USA, whereas the reverse pattern can be seen in Brazil.',
    questions: [
      gap(
        'Đoạn giới thiệu chỉ số và đối tượng so sánh → {A}',
        'A giới thiệu tỷ lệ, nhóm tuổi và phạm vi quốc gia.',
        'A/B/C',
      ),
      gap(
        'Đoạn nêu xu hướng chính theo tuổi → {B}',
        'B khái quát nhóm thường chi nhiều nhất.',
        'A/B/C',
      ),
      gap(
        'Đoạn đối chiếu xu hướng theo quốc gia → {C}',
        'Whereas nối hai xu hướng trái ngược ở Mỹ và Brazil.',
        'A/B/C',
      ),
    ],
  },
  18: {
    title: 'Listening Section 3 · Australian Film Institute',
    tip: 'Nghe và hoàn thành các cụm bị động bằng tối đa ba từ.',
    text: 'The Australian Film Institute was founded in nineteen fifty-eight. It is well known for its awards ceremony. In nineteen eighty-six, television categories were added to the list of awards.',
    questions: [
      gap('The institute {was founded} in 1958.', 'Giữ cả was và quá khứ phân từ.'),
      gap(
        'It is {well known|well-known} for its awards ceremony.',
        'Sau is điền cụm chỉ sự nổi tiếng.',
      ),
      gap(
        'Television categories {were added} in 1986.',
        'Categories số nhiều nên dùng were added.',
      ),
    ],
  },
  19: {
    title: 'Speaking Part 3 · Protecting animals',
    tip: 'Chọn mệnh đề thích hợp rồi phát triển câu trả lời của bạn về bảo tồn.',
    text: 'Do you think we do enough to protect wildlife? Can zoos help? Is hunting ever justified?',
    questions: [
      gap(
        'Rainforests {that have been damaged} need time to recover.',
        'Mệnh đề xác định khu rừng nào cần hồi phục.',
        'that have been damaged/where have been damaged',
      ),
      gap(
        'Zoos, {which can support research}, must also give animals enough space.',
        'Mệnh đề bổ sung giữa hai dấu phẩy cần which.',
        'that can support research/which can support research',
      ),
      gap(
        'I oppose hunting {when the main purpose is enjoyment}.',
        'When giới hạn hoàn cảnh mà người nói phản đối.',
        'which the main purpose is enjoyment/when the main purpose is enjoyment',
      ),
    ],
  },
  20: {
    title: 'Reading · Women and invention',
    tip: 'Tìm danh từ trung tâm hoặc cụm bổ nghĩa trong đoạn. Dùng nguyên văn.',
    text: 'The scientific education of women was once limited. A dramatic rise in the number of women studying technology has changed the field. Many household products that we use in our daily lives were invented by women.',
    questions: [
      gap(
        'Danh từ trung tâm trong “the scientific education of women” → {education}',
        'Chính education quyết định cách chia was.',
      ),
      gap(
        'Cụm chủ ngữ trước “in the number of women” → {a dramatic rise}',
        'Giữ đủ từ hạn định, tính từ và danh từ.',
      ),
      gap(
        'Mệnh đề xác định bổ nghĩa cho “household products” → {that we use in our daily lives}',
        'That đóng vai trò tân ngữ của use.',
      ),
    ],
  },
}
