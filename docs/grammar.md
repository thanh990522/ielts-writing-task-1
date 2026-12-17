# Ngữ pháp trong lộ trình Writing

Tài liệu tham khảo là *Collins Grammar for IELTS* của Fiona Aish và Jo Tomlinson, bản PDF trong kho. Các phần giải thích bằng tiếng Việt, ví dụ tiếng Anh và câu luyện được biên soạn theo mục tiêu từng bài. Mỗi mục lấy một chủ điểm chính và liên hệ với nhiệm vụ viết gần nhất. Các unit về động từ tình thái trong quá khứ (13) và câu tường thuật (15) được để dành cho ngữ cảnh khác.

## Chọn cấu trúc khi dạy

| Mục tiêu | Unit tham khảo | Cách áp dụng |
| --- | --- | --- |
| Giới thiệu biểu đồ | 6–9, 18–20 | Xác định danh từ chính, chia động từ, phân biệt số lượng và khối lượng, viết lại câu bằng bị động hoặc mệnh đề quan hệ |
| Viết Overview và so sánh | 7, 10–11, 16–17 | Chọn điểm nổi bật, xếp hạng, chỉ rõ đại lượng thay thế bởi *that* hoặc *those*, phân biệt hai xu hướng |
| Mô tả thay đổi và dự báo | 1–6, 9, 20 | Chọn thì theo trục thời gian, đổi động từ thành cụm danh từ, kiểm tra chênh lệch và điểm cuối |
| Quy trình và bản đồ | 10, 18 | Chọn đối tượng chịu tác động, nối hai bước cùng đối tượng, mô tả công trình được thay thế |
| Đọc đề và mở bài luận | 6, 10, 12, 14, 17–18 | Giữ phạm vi của *only* và *all*, giữ mức độ chắc chắn, đặt điều kiện cho quan điểm |
| Triển khai và soát đoạn | 6–8, 10, 14, 16–17, 19 | Viết câu chủ đề, giải thích hệ quả, đưa ví dụ, nhượng bộ, kiểm tra từ quy chiếu và hòa hợp chủ vị |
| Sáu dạng đề Task 2 | 11–12, 14, 18–20 | Phân biệt lời khuyên với nghĩa vụ, cân nhắc hai mặt, nêu giải pháp giả định, trả lời hai câu hỏi độc lập |

Trên web, tìm **ngữ pháp** hoặc gõ một cụm như **provided that**. Ví dụ có thể mở ngay [so sánh gấp đôi](https://thanh990522.github.io/master-ielts/#hoc/7-2/8) hoặc [đồng ý có điều kiện](https://thanh990522.github.io/master-ielts/#hoc/22-3/6). Trong chế độ trình chiếu, giáo viên có thể hiện đáp án từng câu. Với câu viết lại, hệ thống kiểm tra cả dấu câu và chữ hoa theo đáp án đã biên soạn. Nếu có cách viết khác vẫn đúng, người học có thể đánh dấu **Đã hiểu** trong danh sách ôn.

## Dữ liệu và tiến độ

- Task 1 có 43 mục mới với 86 câu. Task 2 có 24 mục mới với 48 câu. Chín mục có nhãn nâng cao. Mỗi câu đã nộp tính một bước. Đọc công thức, xem đáp án và làm lại không làm tăng số bước.
- Mỗi lesson giữ nguyên mã câu cũ và nhóm Homework mặc định. Hai câu ngữ pháp nối vào cuối dữ liệu lưu. Hàm `tabOrder` giữ thứ tự các khóa dữ liệu đã đồng bộ. `classSlides` ghép lý thuyết với câu luyện, còn `homeSets` tập hợp bài về nhà. Giáo viên có thể chọn nhóm ngữ pháp riêng trong **Quản trị → Homework**.
- Vẫn có 954 mã đồng bộ. Tỷ lệ trên lớp tính theo 799 bước, gồm 631 ở Task 1 và 168 ở Task 2. Phần Homework tính riêng 155 câu. Nếu đã cập nhật Apps Script cho 954 mã thì không cần triển khai lại khi tách Homework. Để đồng bộ lên bảng lớp, triển khai phiên bản mới của [Code.gs](../apps-script/Code.gs) trên URL cũ theo [hướng dẫn](../README.md). Giữ nguyên bảng tính và khóa hiện tại.

## Thêm nội dung

- `src/grammar/reports.ts` và `src/grammar/essays.ts` ánh xạ mã bài tới cấu trúc, câu ví dụ và cặp bài tập. Trong ví dụ, dùng ngoặc vuông và ngoặc nhọn để tô hai thành phần liên quan. Tham số `before` nhận chỉ số mục gốc tính từ 0 hoặc `'practice'` cho phần Vận dụng. Bài điền từ dùng `___` và phân cách đáp án các ô bằng ` / `.
- Có thể gắn thuộc tính `grammar` kiểu `Grammar` cho từng hoạt động `mode: 'lesson'` trong [khung Reading, Listening và Speaking](writing-task-2.md). Khi soạn bài mới, chọn ngữ cảnh theo đoạn đọc, bản nghe hoặc chủ đề nói. Hai câu luyện sẽ đứng trước câu hỏi chính. Dùng mã hoạt động mới nếu cần thay đổi thứ tự câu của một hoạt động đã phát hành. Phòng thi giữ nguyên đề và thời gian.
- Chạy `npm test` và `npm run build` để kiểm tra dữ liệu, điều hướng và mã tiến độ trước khi xuất bản.
