# ielts-writing-task-1

Khóa học IELTS Academic Writing Task 1 bằng tiếng Việt. Ứng dụng chạy bằng React, TypeScript và Vite. Font Be Vietnam Pro, hình minh hoạ và hai phần sách đều được đóng gói tại chỗ.

## Chạy trên máy phát triển

Dùng Node.js 24 và npm ở thư mục chứa `package.json`.

```sh
npm ci
npm test
npm run dev -- --host 0.0.0.0
```

Máy chủ phát triển dùng cổng 3000. Không cần tài khoản, API key hay cơ sở dữ liệu.

- `npm run build` kiểm tra kiểu và tạo website tĩnh trong `dist/`. Phục vụ nội dung thư mục này ở gốc tên miền hoặc trong một thư mục con có dấu `/` cuối URL.
- `npm run preview` kiểm tra bản build qua máy chủ cục bộ.
- `npm run offline` tạo một tệp độc lập `dist/IELTS-Writing-Task-1.html` có nhúng hai PDF. Chạy sau `npm run build` vì lệnh build dọn lại thư mục đầu ra. Để xuất sang vị trí khác, dùng `npm run offline -- /duong/dan/Task-1.html`.

## Học và tra cứu

- Trang **Tổng quan** mở mặc định ở **Theo sách**. Bốn bài theo sách trải từ trang 12 đến 104, chia thành chín chương, 43 phần và 316 câu, bao gồm cả câu tự kiểm tra thêm. Bấm **Mục lục** để chọn phần hoặc **Vào học** để đọc theo thứ tự. Các chương **Bổ trợ** là bài luyện thêm do ứng dụng biên soạn. Dùng Ctrl+K hoặc Cmd+K để tìm bài, chủ đề hoặc số trang in.
- Bấm **Trang** ở đầu từng mục để đối chiếu bản in ngay trong bài hoặc mở **Sách gốc** từ thanh bên. Tệp `11-65` chứa trang in 12–66. Tệp `task 1` chứa trang 67–104 và 242–261. Các địa chỉ `#sach/12`, `#sach/67` và `#sach/242` mở các phần tương ứng.
- Các phần lý thuyết, ví dụ và bài tập được xếp cùng trang theo trình tự sách. Chọn **Xem đáp án** ở mỗi câu để xem và ẩn mẫu độc lập. Xem trước giữ nguyên bản nháp và tiến độ. Nhấn **Nộp bài** để tự mở phần đối chiếu. Bạn có thể điền trực tiếp vào 83 ô của 54 câu hoặc chọn **Nhập theo dòng** và dùng dấu / giữa các ô. Khi sửa bài, mở **Lần nộp trước** để xem lại hoặc khôi phục câu trả lời. Đáp án có giải thích và liên kết đến trang sách nếu có. Chọn **Hoàn thành bài học** khi đã nộp đủ các câu.
- Mở **Câu cần ôn** từ thanh bên để lọc câu ngắn, bài viết và câu đang sửa. Bấm vào từng mục để trở về đúng câu. Câu sẽ rời danh sách khi lần nộp mới không còn cảnh báo hoặc khi bạn đánh dấu **Đã hiểu**.
- Bản gốc giữ nguyên hai PDF. Phần học tương tác trình bày lại văn bản, bảng từ vựng, ví dụ, bài tập và bài mẫu. Một số lời dẫn được biên tập, có thêm minh họa, bài tự kiểm tra và ghi chú khi mẫu in khác hình. Những hình vẽ lại có số liệu ước lượng được chú thích. Khi có khác biệt, tra cứu trang gốc.
- Hệ thống phản hồi kiểm tra từ khoá, số liệu, cấu trúc và một số lỗi ngữ pháp bằng quy tắc trên thiết bị. Màu đánh dấu thể hiện khác biệt với mẫu. Cách viết khác vẫn có thể phù hợp. Phần này luôn hoạt động, kể cả khi AI đang tắt.
- Tiến độ, bản nháp, đáp án đã nộp và ghi chú lưu trong trình duyệt trên thiết bị đang học. Xoá dữ liệu của trang sẽ xoá các mục đã lưu. PDF cá nhân trong **Tủ sách cá nhân** được lưu bằng IndexedDB.
- Bản build và HTML độc lập có chứa nội dung sách. Kiểm tra quyền phân phối trước khi chia sẻ công khai.

## Chấm AI trên thiết bị

Mở **Chấm AI** (`#cham-ai`) và chọn **Tải và bật AI** hoặc **Chọn tệp GGUF**. Sau khi mô hình sẵn sàng, mở bài luyện rồi nhấn **Nộp bài**. Có thể bật sau khi nộp rồi chọn **Chấm bài này**. Sửa bài sẽ hủy lượt chấm đang chạy và bỏ kết quả gắn với nội dung cũ. Có thể chuyển giữa các bài khi chờ, giữ nguyên thẻ trình duyệt.

- Ứng dụng dùng phương pháp của skill `assess-ielts-academic-writing` với mô hình cục bộ. Đây là phần triển khai độc lập, không có kết nối dịch vụ SkillCheck hoặc tài khoản ChatGPT. Để dùng chính skill trong ChatGPT, chọn **Tải đề và bài làm (.txt)** và gửi tệp vào phiên có skill cùng nguồn tiêu chí nếu cần.
- Trình duyệt chạy mô hình Instruct bằng WebAssembly và WebGPU khi được hỗ trợ. Bước tải tùy chọn truy cập [Qwen2.5 3B Instruct GGUF](https://huggingface.co/Qwen/Qwen2.5-3B-Instruct-GGUF), bản Q4_K_M khoảng 2,1 GB. Mô hình không nằm trong gói web. Khuyến nghị Chrome mới trên máy tính và có ít nhất 4 GB RAM trống. Khi bị chặn mạng, có thể chọn tệp GGUF đơn từ nguồn đáng tin cậy trên máy.
- AI chỉ bật trong thẻ hiện tại. Trình duyệt có thể giữ bản tải trong bộ nhớ đệm. Bật lại khi tải lại trang. Không gửi đề và bài viết tới dịch vụ chấm. Bản HTML độc lập hoạt động ngoại tuyến với tệp GGUF cục bộ. Máy chỉ có CPU có thể mất nhiều phút cho mỗi lượt.
- Khi phục vụ website qua HTTPS, có thể đặt hai header `Cross-Origin-Opener-Policy: same-origin` và `Cross-Origin-Embedder-Policy: require-corp` để hỗ trợ đa luồng như cấu hình Vite. Nếu không có hai header này, ứng dụng vẫn có thể dùng một luồng.
- Áp dụng bốn cột cho Academic Task 1 trong PDF *IELTS Writing Band Descriptors* do người dùng cung cấp, bản tháng 5/2023, trang vật lý 3–5. Nguồn và mã SHA-256 của PDF được ghi trong `src/ai/rubric.ts`. Không dùng mô tả riêng của General Training hoặc Task 2.
- Nếu chỉ gửi một đoạn trong đề trọn bài, hãy đánh dấu **Tôi chỉ nộp một phần bài viết** để bỏ phần tính band và kiểm tra yêu cầu toàn bài. Bốn đề trọn bài nằm tại `#tap/6-1`, `#tap/18-1`, `#tap/18-2` và `#tap/18-3`. Mô hình đọc riêng từng cột tiêu chí, đề, dữ liệu hình và bài gốc trước bước gợi ý sửa. Mỗi điểm nguyên phải có trích dẫn tìm được trong bài. Thiếu dữ liệu hình hay thiếu bất kỳ tiêu chí hợp lệ nào thì không tính điểm tổng. Bốn điểm có trọng số bằng nhau. Hiển thị cả trung bình gốc và giá trị làm tròn đến 0,5 gần nhất, làm tròn lên khi ở giữa.
- 149 câu và đoạn viết mở chỉ nhận góp ý. 214 bài còn lại dùng quy tắc đối chiếu nhanh. Chỉ các đoạn trích xác định được duy nhất, không chồng lấn và được mô hình đánh dấu lỗi rõ ràng mới được đưa vào bản sửa tối thiểu. Bài gốc được giữ riêng.
- Đây là **band ước lượng phục vụ học tập**. Chưa hiệu chỉnh bằng bộ bài có điểm tham chiếu. Việc trích đúng chuỗi ký tự không đảm bảo nhận định của mô hình đúng. Hãy kiểm tra số liệu, dẫn chứng và đề xuất sửa, nhất là khi dùng mô hình nhỏ.

## Cấu trúc mã

- `src/book/` chứa nội dung theo bốn bài, ánh xạ trang in và câu hỏi, hình minh họa và bảng tiêu chí trong sách. `tests/flow.test.mjs` kiểm tra thứ tự, phạm vi trang và câu hỏi.
- `src/opening.ts`, `src/textbook.ts`, `src/keys.ts` và `src/samples.ts` chứa lộ trình theo sách, câu hỏi và bài mẫu. `src/course.ts` ghép lộ trình và các bài bổ trợ.
- `src/plots.ts`, `src/Plot.tsx` và `src/Charts.tsx` chứa số liệu và giao diện tương tác.
- `src/Original.tsx` hiển thị các trang theo số in. `src/Reader.tsx` hỗ trợ đọc thêm tài liệu cá nhân.
- `src/Study.tsx`, `src/Practice.tsx`, `src/review.ts` và `src/progress.ts` xử lý bài nộp, phản hồi và tiến độ.
- `src/ai/` xử lý nguồn dữ liệu bài viết, mô tả band, mô hình cục bộ, kiểm tra đầu ra, hàng đợi và giao diện. `tests/ai.test.mjs` dùng dữ liệu kiểm thử để kiểm tra các quy tắc này, không đo độ chính xác của mô hình.
- `tests/course.test.mjs` kiểm tra liên kết trang, dữ liệu hình, đáp án và một số tình huống chấm bài.
