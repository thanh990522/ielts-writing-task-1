# IELTS Academic Writing Task 2

Khóa học được biên soạn bằng tiếng Việt từ ba phần PDF *IELTS từ A đến Z Writing Task 2* và bản *IELTS Made Easy – Step-by-step guide to writing a Task 2* trong kho. Ba tệp đầu có 80, 55 và 62 trang, tệp sau có 108 trang. Các trang quét gồm cả bài tập và phần đáp án. Khóa học gộp nội dung trùng, lược quảng cáo, dùng ví dụ và bài luận mới để học viên thực hành. Các đề là đề luyện tập.

## Đối chiếu học liệu

| Lesson | IELTS từ A đến Z | IELTS Made Easy | Học viên thực hiện |
| --- | --- | --- | --- |
| 01–04 | Giới thiệu, dạng bài, lập dàn ý, bốn giai đoạn tìm ý | Unit 1–4 | Chia thời gian, xác định giới hạn, chuyển đề thành câu hỏi trọng tâm, tìm ý và phân đoạn |
| 05–08 | Viết lại câu, chuyển thể, mở bài theo dạng | Unit 5, 9 | Giữ mức độ, đổi từ loại và chủ động sang bị động, viết luận điểm trọn ý |
| 09–13 | Luận đề, giải thích, ví dụ, nhượng bộ | Unit 6, 7, 9 | Phát triển một ý hoặc nhiều ý cùng trọng tâm, thêm ví dụ có tác động và phản biện |
| 14–18 | Cụm từ theo chức năng, công nghệ và môi trường, kết bài, kiểm tra lỗi | Unit 5, 10 | Dùng quy chiếu, chọn từ nối, viết kết luận và sửa lỗi |
| 19–24 | Ý kiến, thảo luận, thảo luận kèm quan điểm, nguyên nhân và giải pháp, hai câu hỏi | Unit 8, 9 và bài tập tổng hợp | Viết bài hoàn chỉnh và tự rà soát |

Phần cuối tách **Advantages and disadvantages** và **Outweigh** để học viên nhận ra khi nào cần so sánh mức độ. Lesson 23 tách nguyên nhân, vấn đề và hệ quả trước khi chọn giải pháp. Lesson 24 yêu cầu trả lời hai câu hỏi độc lập.

Trên lớp, mỗi lesson có ba mục. Mục đầu ghép lý thuyết với câu kiểm tra nhanh. Tiếp đến là [ngữ pháp](grammar.md) với hai câu luyện trên cùng màn hình. Mục cuối ghép hướng dẫn triển khai với hai câu vận dụng. Chọn **Về danh sách bài** để chọn lesson tiếp theo. Mỗi lesson có hai câu riêng trong **Homework**. Tổng cộng 48 mục lý thuyết và 168 câu, gồm 48 câu ngữ pháp và 48 câu Homework. Sáu bài cuối có một bài luận từ 250 từ trong Homework. Phòng thi dùng lại sáu đề này, ghép với sáu bài báo cáo Task 1 tương ứng. Ở phòng thi, học viên xem đáp án và tự rà soát sau khi nộp.

## Cập nhật nội dung

- Sửa phần dẫn nhập và kỹ thuật mở bài trong `src/essay/foundations.ts`, phát triển đoạn và chữa lỗi trong `src/essay/development.ts`. `src/essay/units.ts` tổ chức các chương và sáu dạng đề. `src/essay/models.ts` chứa bài mẫu. Giữ mã đề ổn định để mở lại lịch sử.
- `src/catalog.ts` gộp bài học. Task 1 dùng các mã gốc 1–9, mã 10–18 vẫn dành cho liên kết cũ. Task 2 bắt đầu ở mã 21. Giữ thứ tự các bài và câu đã xuất bản để bảo toàn tiến độ.
- `src/exam.ts` ghép cặp theo thứ tự đề. Nếu bổ sung bộ đề, kiểm tra cả hình, đơn vị, đề tiếng Anh và bài mẫu. Mỗi đề có mã riêng. Bài thi thử không tự đánh dấu đã học hay hoàn thành Homework.
- Lịch mặc định gồm 14 buổi Task 1 và 10 buổi Task 2. Giữ nguyên lịch riêng đã xuất bản. Khi sửa danh sách bước học, cập nhật tập `VALID` của Apps Script và triển khai phiên bản mới trên cùng URL.
- Chạy `npm test` và `npm run build` trước khi xuất bản.

## Mở thêm kỹ năng

Các nhóm Reading, Listening, Speaking nằm trong `src/skillBank.ts`. Mỗi nhóm có danh sách `activities`. Khi có nội dung, trang chủ và thanh bên tự mở liên kết tới nhóm. Hoạt động có `mode: 'exam'` mở thêm liên kết từ phòng luyện thi. Khung này lưu câu trả lời trên thiết bị và hỗ trợ trình chiếu lý thuyết. Phần quản trị lớp và đồng bộ Sheets hiện áp dụng cho Writing.

Ví dụ dưới đây minh họa cách thêm một mục vào `activities` của Reading.

```ts
{
  id: 'main-idea-01',
  title: 'Xác định ý chính',
  mode: 'lesson',
  rule: 'Topic + controlling idea',
  explanation: 'Tìm chủ đề chung rồi xem tác giả nói điều gì về chủ đề đó.',
  material: { kind: 'passage', text: 'Trees shade pavements and keep streets cool in summer.' },
  questions: [{
    prompt: 'What benefit of trees does the writer describe?',
    answer: 'They help cool streets.',
    why: 'Shade và keep streets cool đều nói đến tác dụng giảm nóng.'
  }],
  homework: {
    title: 'Tóm tắt một đoạn mới',
    material: { kind: 'passage', text: 'Green roofs absorb rainwater and slow runoff during storms.' },
    questions: [{
      prompt: 'How can green roofs help during a storm?',
      answer: 'They absorb rainwater and slow runoff.',
      why: 'Hai động từ absorb và slow nêu tác dụng chính.'
    }]
  }
}
```

Thuộc tính `homework` là tùy chọn trong mỗi lesson của cả ba kỹ năng. Bài ở nhà có tài liệu, câu hỏi và vùng lưu riêng. Học viên mở từ `#homework` và quay về đó sau khi làm xong. Các câu trên lớp xuất hiện cùng nhau, cuối bài quay lại danh sách kỹ năng để chọn lesson khác.

Để tạo một lượt luyện có giới hạn thời gian, đổi `mode` thành `'exam'` và bỏ `rule`, `explanation`, `homework`, rồi thêm `minutes`. Chọn một mã mới. Với Listening dùng `{ kind: 'recording', src: './audio/lesson-01.mp3', transcript: '…' }` và lưu tệp trong `public/audio/`. Với Speaking dùng `{ kind: 'cue', text: '…', points: ['…'] }`. Khung Speaking cung cấp thẻ gợi ý và vùng nhập để phác thảo câu trả lời. Các mẫu không tự ghi âm hay chấm điểm.
