import { planning, openings } from './foundations.ts'
import { body, editing } from './development.ts'
import { papers } from './models.ts'
import { seminar, concept as g, gap, write as w } from './schema.ts'

function full(i: number) {
  const { prompt, answer, why } = papers[i]
  return { ...w(prompt, answer, why), report: true, advanced: true }
}
const types = [
  seminar(
    'Opinion · Mức độ đồng ý',
    g(
      'Phạm vi của nhận định',
      'To what extent → mức đồng ý + lý do',
      'All sports should be compulsory at school. → I support regular exercise but oppose making every sport compulsory.',
      [
        'Tìm điểm tranh luận',
        'Đề nói mọi môn thể thao đều bắt buộc. Chỉ nêu lợi ích tập thể dục là chưa đủ.',
      ],
      [
        'Chọn cách trả lời',
        'Ủng hộ hoàn toàn bằng hai lý do hoặc đồng ý có giới hạn và giải thích điều kiện.',
      ],
      [
        'Giữ giọng nhất quán',
        'Đọc hai câu chủ đề sau thesis. Đảm bảo chúng cùng bảo vệ một lập trường.',
      ],
    ),
    gap(
      'I agree ___ the proposal to offer pupils a choice of sports.',
      'with',
      'Agree with a proposal hoặc agree that + mệnh đề.',
    ),
    g(
      'Lập dàn ý cho một phản đối',
      'Acknowledge value → challenge requirement → propose choice',
      papers[0].prompt,
      ['Mở bài', 'Phân biệt giá trị của hoạt động với việc bắt buộc tham gia.'],
      ['Đoạn 1', 'So sánh một học sinh rảnh sau giờ học với người đang phải chăm em.'],
      ['Đoạn 2', 'Xét cam kết lâu dài từ phía tổ chức nhận tình nguyện viên.'],
    ),
    'Kiểm tra xem kết bài đã trả lời yêu cầu bắt buộc đối với mọi học sinh chưa.',
    w(
      'Viết thesis ủng hộ tập thể dục nhưng phản đối việc áp đặt cùng môn thể thao cho cả lớp.',
      'I favour regular exercise, but I do not believe every pupil should have to play the same sport.',
      'Quan điểm tách mục tiêu và phương tiện.',
      'exercise|sport;everyone|every|all|same',
    ),
    w(
      'Nêu ngoại lệ cho nhận định Every teenager has time for unpaid work.',
      'Teenagers who care for younger siblings may have little free time after school.',
      'Một hoàn cảnh cụ thể làm rõ phạm vi của every.',
      'teenagers|students|pupils;time|busy',
    ),
    w(
      'Lập dàn ý bằng hai câu chủ đề cho đề hoạt động cộng đồng trong phần gợi ý.',
      'Compulsory service can disadvantage teenagers with family duties. Voluntary schemes may also attract more committed participants.',
      'Hai câu xét hoàn cảnh người học và lợi ích của tổ chức.',
      'service|community|compulsory;voluntary|volunteers|commitment',
    ),
    full(0),
  ),
  seminar(
    'Discussion · Hai quan điểm và ý kiến riêng',
    g(
      'Đọc đủ ba nhiệm vụ',
      'View A + View B + my position',
      'Some favour public funding for artists. Others prefer private sponsorship. Discuss both views and give your opinion.',
      [
        'Bên A',
        'Vì sao người khác có thể ủng hộ tài trợ công? Nghệ thuật ít khán giả vẫn có giá trị văn hóa.',
      ],
      [
        'Bên B',
        'Nhà tài trợ tư nhân có thể chia sẻ gánh nặng ngân sách. Đánh giá lý lẽ này công bằng.',
      ],
      [
        'Ý riêng',
        'Khi đề có give your opinion, nêu tiêu chí quyết định và thể hiện đánh giá riêng xuyên suốt.',
      ],
    ),
    gap(
      'Discuss ___ views and give your own opinion.',
      'both',
      'Both yêu cầu thảo luận cả hai phía.',
    ),
    g(
      'Chọn theo tiêu chí',
      'Đại học ↔ đi làm · tiêu chí là yêu cầu nghề',
      papers[1].prompt,
      [
        'Đoạn thứ nhất',
        'Giải thích vì sao kỹ sư cần nền tảng trước khi chịu trách nhiệm công trình.',
      ],
      ['Đoạn thứ hai', 'Đối chiếu người học nghề có thể cải thiện qua phản hồi hằng ngày.'],
      [
        'Quan điểm',
        'Lập trường có điều kiện vẫn rõ nếu chỉ ra nghề nào hợp con đường nào và vì sao.',
      ],
    ),
    'Bỏ câu In my opinion đi rồi đọc lại. Lập luận vẫn nên cho thấy bạn đánh giá hai lựa chọn thế nào.',
    w(
      'Nêu lý do một số người ủng hộ trợ cấp nghệ thuật.',
      'Supporters argue that public funding protects cultural projects with small audiences.',
      'Supporters argue phân biệt tiếng nói người khác với người viết.',
      'funding|subsidies|support;art|arts|cultural',
    ),
    w(
      'Viết câu phản ánh quan điểm đối lập về tài trợ tư nhân.',
      'Others prefer private sponsorship because it leaves public funds available for essential services.',
      'Others tạo cặp với supporters.',
      'private;sponsorship|support|funding',
    ),
    w(
      'Viết mở bài cho đề đại học và đi làm, nêu tiêu chí lựa chọn nghề.',
      'School leavers can pursue a degree or enter the workforce directly. I believe the better route depends on the demands of their chosen profession.',
      'Hai lựa chọn xuất hiện trước tiêu chí của người viết.',
      'university|degree;work|workforce|employment|job',
    ),
    full(1),
  ),
  seminar(
    'Advantages & disadvantages · Phân tích hai mặt',
    g(
      'Phân biệt mô tả và cân nhắc',
      'Benefits + drawbacks → giải thích cả hai',
      'What are the advantages and disadvantages of working from home?',
      [
        'Tìm đối tượng',
        'Ai chịu tác động của làm việc tại nhà? Có thể chọn nhân viên cho cả hai mặt.',
      ],
      ['Mặt lợi', 'Giảm đi lại giải phóng thời gian cho gia đình.'],
      ['Mặt bất lợi', 'Ít gặp trực tiếp gây khó cho nhân viên mới cần phản hồi nhanh.'],
    ),
    gap(
      'Điền từ trái nghĩa với advantages. What are the benefits and ___ of this change?',
      'drawbacks',
      'Drawbacks là các mặt bất lợi.',
      'disadvantages',
    ),
    g(
      'Giữ cùng một phạm vi so sánh',
      'Trước đại học → trải nghiệm nghề ↔ gián đoạn học tập',
      papers[2].prompt,
      ['Mặt lợi', 'Trải nghiệm công việc trước khi đầu tư vào một ngành học.'],
      ['Mặt hại', 'Khó lấy lại nhịp đọc, làm bài và nộp đúng hạn sau một năm.'],
      ['Kết bài', 'Tóm tắt cả hai. Đề này không yêu cầu xếp hạng mức độ quan trọng.'],
    ),
    'Gắn cả hai tác động với cùng quyết định nghỉ một năm trước đại học.',
    w(
      'Viết câu nêu lợi ích của làm việc ở nhà đối với thời gian cá nhân.',
      'Working from home frees up time that employees would otherwise spend commuting.',
      'Would otherwise spend diễn tả tình huống thay thế.',
      'home;time|commuting',
    ),
    w(
      'Thêm một mặt bất lợi cho nhân viên mới vào công ty.',
      'New employees may struggle to get quick feedback when their colleagues work remotely.',
      'Chi tiết quick feedback chỉ ra khó khăn cụ thể.',
      'new;feedback|advice|help',
    ),
    w(
      'Viết câu kết bài cân bằng cho đề năm nghỉ trước đại học.',
      'In summary, a gap year may clarify career goals but can make it harder to resume regular study.',
      'Hai tác động được đặt song song, không thêm nguyên nhân mới.',
      'year|break;study|studying|academic',
    ),
    full(2),
  ),
  seminar(
    'Outweigh · Cân nhắc bên nào lớn hơn',
    g(
      'Lựa chọn thước đo',
      'Mức độ × thời gian × số người chịu tác động',
      'A free bus pass saves each passenger a small amount daily. Over a year, this can determine whether a low-income worker can afford to commute.',
      [
        'Nhận diện',
        'Outweigh cần câu trả lời bên nào đáng kể hơn. Đếm số lợi ích không cho biết trọng lượng của chúng.',
      ],
      [
        'Đặt tiêu chí',
        'Xét độ lâu dài, quy mô hoặc khả năng thay thế. Đây là cách suy nghĩ định tính.',
      ],
      [
        'Phán xét',
        'Dùng cùng một tiêu chí cho hai phía. Nêu rõ vì sao một bên có sức nặng lớn hơn.',
      ],
    ),
    gap(
      'Điền động từ mang nghĩa lớn hơn về tầm quan trọng. The long-term gains ___ the costs.',
      'outweigh',
      'Outweigh đi thẳng với tân ngữ, không cần than.',
    ),
    {
      ...g(
        'So sánh bằng khả năng thay thế',
        'While A offers …, B carries more weight because …',
        papers[3].prompt,
        [
          'Nhận lợi ích',
          'Thực phẩm dễ hỏng đến được khách hàng nhanh hơn, giảm thất thoát thu nhập.',
        ],
        [
          'So lựa chọn',
          'Trái cây đông lạnh hoặc sản phẩm địa phương có thể cung cấp chất dinh dưỡng tương tự.',
        ],
        ['Cân mức độ', 'So lợi ích mùa vụ và tác động lâu dài của lượng phát thải.'],
      ),
      advanced: true,
    },
    'Đặt câu cân nhắc ngay sau phần phân tích. Người đọc cần thấy tiêu chí dẫn đến lựa chọn.',
    w(
      'Viết thesis cho rằng lợi ích của giao thông công cộng miễn phí lớn hơn chi phí.',
      'I believe the benefits of free public transport outweigh its financial costs.',
      'Thesis trả lời hướng so sánh một cách trực tiếp.',
      'outweigh;costs|cost',
    ),
    w(
      'Dùng while so sánh tiện lợi ngắn hạn với thiệt hại môi trường dài hạn.',
      'While air freight offers immediate convenience, its environmental impact can last for decades.',
      'Hai mốc thời gian làm rõ tiêu chí.',
      'while;impact|damage|harm',
    ),
    w(
      'Phát triển ý trái cây theo mùa có thể thay thế hàng nhập bằng đường hàng không.',
      'Local fruit can provide similar nutrients, so the extra benefit of flying fresh produce across borders is limited.',
      'Khả năng thay thế làm giảm giá trị tăng thêm của vận chuyển nhanh.',
      'local|seasonal;fruit|produce|food',
      true,
    ),
    full(3),
  ),
  seminar(
    'Causes, problems & solutions · Xử lý đúng vấn đề',
    g(
      'Tìm đúng chiều nhân quả',
      'Cause → hiện tượng → problem hoặc effect',
      'High rents push workers to the suburbs. Longer commutes then reduce family time.',
      ['Causes', 'Vì sao người lao động chuyển đi? Giá thuê cao là điều xảy ra trước.'],
      [
        'Problems và effects',
        'Điều gì xảy ra sau đó? Mất thời gian cho gia đình là vấn đề. Effects còn có thể bao gồm hệ quả tích cực.',
      ],
      [
        'Solutions',
        'Ai có thể làm gì để giảm nguyên nhân hoặc hệ quả? Trả lời theo đúng phần đề yêu cầu.',
      ],
    ),
    gap(
      'High rents lead ___ longer commutes.',
      'to',
      'Lead to + danh từ hoặc V-ing diễn tả kết quả.',
    ),
    g(
      'Ghép đúng cặp nguyên nhân và biện pháp',
      'Nguyên nhân → người thực hiện → hành động → tác dụng',
      papers[4].prompt,
      [
        'Ở nhà',
        'Nếu cha mẹ quyết định mọi khoản, có thể giao một ngân sách nhỏ để con tự cân đối.',
      ],
      [
        'Ở trường',
        'Nếu chỉ làm toán rời rạc, thử lập ngân sách giả định rồi thêm một chi phí bất ngờ.',
      ],
      [
        'Kiểm tra',
        'Mỗi giải pháp cần cơ chế và người thực hiện. Nếu đề chỉ hỏi ảnh hưởng, dành đoạn sau cho ảnh hưởng.',
      ],
    ),
    'Gắn mỗi đề xuất với một khó khăn cụ thể ở đoạn trước.',
    w(
      'Viết một nguyên nhân khiến người trẻ thiếu kỹ năng quản lý tiền.',
      'Many teenagers have little practice because their parents make every spending decision for them.',
      'Because chỉ ra nguồn gốc của tình trạng.',
      'parents|families;money|spending|financial',
    ),
    w(
      'Viết một hệ quả, thay vì nguyên nhân, của việc thiếu kỹ năng quản lý tiền.',
      'School leavers may run out of money before their next pay day.',
      'Đây là điều có thể xảy ra sau khi người học phải tự quản lý.',
      'money|debt|bills|spending',
    ),
    w(
      'Viết giải pháp do giáo viên thực hiện khi học sinh ít được thực hành chi tiêu.',
      'Teachers could ask pupils to revise a monthly budget after receiving an unexpected bill.',
      'Bài tập buộc học viên ưu tiên lại các khoản.',
      'teachers|schools;budget|money|spending',
    ),
    full(4),
  ),
  seminar(
    'Two-part question · Hai câu hỏi độc lập',
    g(
      'Tách động từ của mỗi câu',
      'Q1 → giải thích · Q2 → đánh giá',
      'Why do people shop online? Is this a positive or negative development?',
      [
        'Câu hỏi đầu',
        'Why yêu cầu động cơ. Tiện so sánh giá giúp giải thích việc đặt hàng trực tuyến.',
      ],
      [
        'Câu hỏi sau',
        'Positive or negative yêu cầu đánh giá. Chọn tiêu chí và nói rõ chiều tác động.',
      ],
      ['Cân đối', 'Chia đủ thời gian cho từng câu. Không để câu thứ hai chỉ xuất hiện ở kết luận.'],
    ),
    gap(
      'Điền từ hỏi yêu cầu lý do. ___ do people listen to music?',
      'Why',
      'Why mời người viết cung cấp lý do.',
    ),
    g(
      'Hai câu hỏi, một bài luận',
      'Q1 nhu cầu → Q2 lựa chọn → kết bài ghép hai ý',
      papers[5].prompt,
      ['Xã hội', 'Nêu cách bài hát quen thuộc kết nối những người ít trò chuyện.'],
      ['Giáo dục', 'So mức dễ tiếp cận của nhạc quốc tế với nhạc truyền thống ở địa phương.'],
      ['Kết nối', 'Cả hai ý cùng hướng tới vai trò gìn giữ quan hệ giữa các thế hệ.'],
    ),
    'So từng câu mở đoạn với dấu hỏi tương ứng. Kiểm tra cả chủ thể schools trong câu thứ hai.',
    w(
      'Trả lời câu Why do people shop online? bằng một câu nêu động cơ cụ thể.',
      'Many shoppers buy online because they can compare prices across several stores in minutes.',
      'So giá nhanh là động cơ cụ thể.',
      'online;prices|compare',
    ),
    w(
      'Trả lời câu Is online shopping a positive trend? Nêu rõ đánh giá của bạn.',
      'I consider online shopping broadly positive because it gives rural customers more choice.',
      'Đánh giá có đối tượng hưởng lợi và lý do rõ.',
      'online;positive|negative|beneficial|harmful',
    ),
    w(
      'Viết hai câu chủ đề cho đề âm nhạc, một câu về kết nối và một câu về ưu tiên của trường.',
      'Shared songs can strengthen bonds between generations. Schools should prioritise local music because pupils rarely hear it elsewhere.',
      'Hai câu giải quyết hai động từ và đúng chủ thể.',
      'music|songs;school|schools;local|traditional',
      true,
    ),
    full(5),
  ),
]
export const essayUnits = [
  {
    id: 21,
    title: 'Đọc đề và lập dàn ý',
    subtitle: 'Tách yêu cầu, tìm ý và lên kế hoạch trong 40 phút.',
    lessons: planning,
  },
  {
    id: 22,
    title: 'Diễn đạt và mở bài',
    subtitle: 'Paraphrase chính xác và nêu lập trường rõ ràng.',
    lessons: openings,
  },
  {
    id: 23,
    title: 'Xây dựng lập luận',
    subtitle: 'Phát triển đoạn văn, minh họa và phản biện.',
    lessons: body,
  },
  {
    id: 24,
    title: 'Liên kết, kết luận và sửa lỗi',
    subtitle: 'Nối ý, chọn từ theo chủ đề và rà soát bài viết.',
    lessons: editing,
  },
  {
    id: 25,
    title: 'Sáu dạng đề Task 2',
    subtitle: 'Từ phân tích yêu cầu đến bài luận hoàn chỉnh.',
    lessons: types,
  },
]
