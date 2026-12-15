# IELTS with HCT

[Khóa học Writing Task 1](https://thanh990522.github.io/ielts-writing-task-1/) · [Homework](https://thanh990522.github.io/ielts-writing-task-1/#homework) · [Quản trị](https://thanh990522.github.io/ielts-writing-task-1/#admin)

Khóa IELTS Academic Writing Task 1 bằng tiếng Việt, xây dựng với React, TypeScript và Vite. Bản web dùng phông Be Vietnam Pro, hình minh họa và biểu đồ tại chỗ. Hai PDF tham chiếu trong kho mã nguồn không được đóng gói vào website.

## Dành cho học viên

- **Khóa chính** có bốn chuyên đề, chín chương, 43 bài và 316 câu. Phần **Bổ trợ** có 27 bài và 51 câu. Toàn khóa có 113 mục lý thuyết và 89 nhóm câu hỏi.
- Chọn **Bắt đầu học** hoặc mở mục lục chuyên đề. Dùng **Ctrl+K** hoặc **Cmd+K** để tìm nội dung. Mỗi mục có đường dẫn riêng, chẳng hạn [giới thiệu Task 1](https://thanh990522.github.io/ielts-writing-task-1/#hoc/1-1/2).
- Chọn **Đánh dấu đã học** để ghi nhận lý thuyết hoặc dùng nút chuyển mục ở cuối phần đọc. Mỗi mục lý thuyết đã học và mỗi câu đã nộp được tính một bước. Tiến độ toàn khóa bao gồm cả bài bổ trợ. Tổng quan hiển thị tiến độ riêng của khóa chính sau khi bắt đầu.
- Với bài tập, nhập câu trả lời, chọn nhanh hoặc điền vào ô trống. Bấm biểu tượng mắt **Đáp án** để xem trước mà không nộp bài. Chọn **Nộp bài** để xem kết quả đối chiếu. Màu đánh dấu giúp so sánh hai cách viết. Có thể có nhiều đáp án đúng cho cùng một đề.
- Bấm **Làm lại** để sửa câu trả lời. Mở **Lần nộp trước** để khôi phục. Mục **Câu cần ôn** đưa bạn đến chính xác câu cần sửa. Chọn **Đã hiểu** để đưa câu ra khỏi danh sách ôn.
- **Homework** hiển thị bài được giao theo hạn nộp. Câu đã nộp trong cùng nhóm của khóa học cũng được tính. Khi hoàn thành, dùng **Tải bài làm** để gửi tệp văn bản cho giáo viên qua kênh riêng. Bạn vẫn có thể làm sau hạn.
- Trình duyệt lưu tiến độ, tên, bản nháp, bài làm và ghi chú trên thiết bị đang học. Xóa dữ liệu trang sẽ xóa thông tin đã lưu. Bài nộp không tự chuyển đến giáo viên hoặc đồng bộ sang thiết bị khác.

## Dành cho giáo viên

1. Mở **Quản trị** và chọn **Xem thử giao diện** để khám phá mà không ảnh hưởng đến lớp. Thoát chế độ này để chỉnh sửa thật.
2. Để xuất bản, dùng tài khoản có quyền ghi vào kho. Tạo [fine-grained personal access token](https://github.com/settings/personal-access-tokens/new) có hạn dùng ngắn, chỉ cho kho `thanh990522/ielts-writing-task-1` với quyền **Contents → Read and write**. Quyền này cho phép sửa mã nguồn trong kho. Giữ kín token và không đưa vào mã nguồn.
3. Kiểm tra đúng địa chỉ [trang quản trị](https://thanh990522.github.io/ielts-writing-task-1/#admin), nhập token và chọn **Kết nối GitHub**. Ứng dụng gửi token trực tiếp tới API GitHub, chỉ giữ trong bộ nhớ khi trang quản trị đang mở. Bấm **Đăng xuất** khi xong.
4. Tab **Bài học** cho phép đóng và mở từng bài hoặc cả nhóm. Bài đóng bị chặn trong luồng học, tìm kiếm và khi truy cập bằng liên kết trực tiếp. Dữ liệu tiến độ vẫn được giữ. Bài giao liên quan sẽ ẩn đến khi bài mở lại.
5. Tab **Homework** cho phép giao một nhóm câu hỏi có sẵn, đặt tiêu đề, hướng dẫn, hạn nộp theo giờ Việt Nam và trạng thái hiển thị. Bấm **Áp dụng**, sau đó **Xuất bản** để cập nhật lớp. Có thể chỉnh sửa, tạm ẩn hoặc xóa bài giao. **Hoàn tác** bỏ các thay đổi chưa xuất bản.
6. GitHub Pages cần thời gian để triển khai. Trang học kiểm tra cấu hình mỗi phút và khi quay lại thẻ. Nếu có người khác vừa lưu, hãy tải lại trước khi sửa tiếp.

Cấu hình lớp là tệp công khai `classroom.json` trên nhánh `gh-pages`. Chỉ nhập thông tin được phép công khai. Không đưa danh sách lớp, tên, điểm hoặc bài làm cá nhân vào tệp. Website tĩnh quản lý việc hiển thị và điều hướng theo lớp. Mã nguồn, học liệu và lịch sử cấu hình đều công khai. Không dùng cơ chế này để bảo vệ tài liệu mật.

## Phát triển và triển khai

Dùng Node.js 24 và npm tại thư mục dự án.

```sh
npm ci
npm test
npm run dev -- --host 0.0.0.0
```

Máy chủ phát triển sử dụng cổng 3000. `npm run build` kiểm tra kiểu và tạo bản tĩnh trong `dist/`. Dùng `npm run preview` để kiểm tra. Đường dẫn tài nguyên tương đối hỗ trợ cả tên miền riêng và thư mục con.

Để chuẩn bị bản cập nhật cho GitHub Pages, chạy các lệnh sau.

```sh
git fetch origin refs/heads/gh-pages:refs/remotes/origin/gh-pages
npm run build
node scripts/prepare-pages.mjs
```

Lệnh cuối kiểm tra và sao chép cấu hình lớp đang được xuất bản vào `dist/`, tạo `.nojekyll` và in mã commit cha. Xuất bản nội dung `dist/` tại thư mục gốc của nhánh `gh-pages` bằng một commit nối tiếp commit đó. Không ép đẩy. Nếu nhánh đã thay đổi, lấy lại cấu hình mới nhất rồi chuẩn bị bản cập nhật lại. `public/classroom.json` chỉ là cấu hình mặc định khi phát triển hoặc khởi tạo lớp.

Bản tự học độc lập có thể tạo bằng `npm run offline -- /duong/dan/Task-1.html`. Bản này mở toàn bộ bài, không đồng bộ lớp và không chứa tệp PDF. Kiểm tra quyền phân phối trước khi chia sẻ học liệu.

## Chấm AI trên thiết bị

Mở **Chấm AI** (`#cham-ai`) và chọn **Tải và bật AI** hoặc **Chọn tệp GGUF**. Sau khi mô hình sẵn sàng, mở bài luyện rồi nhấn **Nộp bài**. Có thể bật sau khi nộp rồi chọn **Chấm bài này**. Sửa bài sẽ hủy lượt chấm đang chạy và bỏ kết quả gắn với nội dung cũ. Có thể chuyển giữa các bài khi chờ, giữ nguyên thẻ trình duyệt.

- Ứng dụng dùng phương pháp của skill `assess-ielts-academic-writing` với mô hình cục bộ. Đây là phần triển khai độc lập, không có kết nối dịch vụ SkillCheck hoặc tài khoản ChatGPT. Để dùng chính skill trong ChatGPT, chọn **Tải đề và bài làm (.txt)** và gửi tệp vào phiên có skill cùng nguồn tiêu chí nếu cần.
- Trình duyệt chạy mô hình Instruct bằng WebAssembly và WebGPU khi được hỗ trợ. Bước tải tùy chọn truy cập [Qwen2.5 3B Instruct GGUF](https://huggingface.co/Qwen/Qwen2.5-3B-Instruct-GGUF), bản Q4_K_M khoảng 2,1 GB. Mô hình không nằm trong gói web. Khuyến nghị Chrome mới trên máy tính và có ít nhất 4 GB RAM trống. Khi bị chặn mạng, có thể chọn tệp GGUF đơn từ nguồn đáng tin cậy trên máy.
- AI chỉ bật trong thẻ hiện tại. Trình duyệt có thể giữ bản tải trong bộ nhớ đệm. Bật lại khi tải lại trang. Không gửi đề và bài viết tới dịch vụ chấm. Bản HTML độc lập hoạt động ngoại tuyến với tệp GGUF cục bộ. Máy chỉ có CPU có thể mất nhiều phút cho mỗi lượt.
- Khi phục vụ website qua HTTPS, có thể đặt hai header `Cross-Origin-Opener-Policy: same-origin` và `Cross-Origin-Embedder-Policy: require-corp` để hỗ trợ đa luồng như cấu hình Vite. Nếu không có hai header này, ứng dụng vẫn có thể dùng một luồng.
- Áp dụng bốn cột cho Academic Task 1 trong PDF *IELTS Writing Band Descriptors* do người dùng cung cấp, bản tháng 5/2023. Nguồn và mã SHA-256 của PDF được ghi trong `src/ai/rubric.ts`. Không dùng mô tả riêng của General Training hoặc Task 2.
- Nếu chỉ gửi một đoạn trong đề trọn bài, hãy đánh dấu **Tôi chỉ nộp một phần bài viết** để bỏ phần tính band và kiểm tra yêu cầu toàn bài. Bốn đề trọn bài nằm tại `#tap/6-1`, `#tap/18-1`, `#tap/18-2` và `#tap/18-3`. Mô hình đọc riêng từng cột tiêu chí, đề, dữ liệu hình và bài gốc trước bước gợi ý sửa. Mỗi điểm nguyên phải có trích dẫn tìm được trong bài. Thiếu dữ liệu hình hay thiếu bất kỳ tiêu chí hợp lệ nào thì không tính điểm tổng. Bốn điểm có trọng số bằng nhau. Hiển thị cả trung bình gốc và giá trị làm tròn đến 0,5 gần nhất, làm tròn lên khi ở giữa.
- 149 câu và đoạn viết mở chỉ nhận góp ý. 214 bài còn lại dùng quy tắc đối chiếu nhanh. Chỉ các đoạn trích xác định được duy nhất, không chồng lấn và được mô hình đánh dấu lỗi rõ ràng mới được đưa vào bản sửa tối thiểu. Bài gốc được giữ riêng.
- Đây là **band ước lượng phục vụ học tập**. Chưa hiệu chỉnh bằng bộ bài có điểm tham chiếu. Việc trích đúng chuỗi ký tự không đảm bảo nhận định của mô hình đúng. Hãy kiểm tra số liệu, dẫn chứng và đề xuất sửa, nhất là khi dùng mô hình nhỏ.

## Cấu trúc mã

- `src/book/` chứa nội dung theo bốn bài, ánh xạ trang in và câu hỏi, hình minh họa và bảng tiêu chí trong sách. `tests/flow.test.mjs` kiểm tra thứ tự, phạm vi trang và câu hỏi.
- `src/opening.ts`, `src/textbook.ts`, `src/keys.ts` và `src/samples.ts` chứa lộ trình theo sách, câu hỏi và bài mẫu. `src/course.ts` ghép lộ trình và các bài bổ trợ.
- `src/plots.ts`, `src/Plot.tsx` và `src/Charts.tsx` chứa số liệu và giao diện tương tác.
- `src/path.ts` quản lý đường dẫn, bước học và tiến độ. `src/classroom.ts`, `src/school.tsx`, `src/adminApi.ts`, `src/Admin.tsx` và `src/Homework.tsx` xử lý cấu hình và quản trị lớp. `tests/classroom.test.mjs` kiểm tra điều hướng, đóng mở bài, hạn nộp, tiến độ và giao tiếp qua API GitHub mô phỏng.
- `src/Study.tsx`, `src/Practice.tsx`, `src/review.ts` và `src/progress.ts` xử lý bài nộp, phản hồi và tiến độ.
- `src/ai/` xử lý nguồn dữ liệu bài viết, mô tả band, mô hình cục bộ, kiểm tra đầu ra, hàng đợi và giao diện. `tests/ai.test.mjs` dùng dữ liệu kiểm thử để kiểm tra các quy tắc này, không đo độ chính xác của mô hình.
- `tests/course.test.mjs` kiểm tra liên kết trang, dữ liệu hình, đáp án và một số tình huống chấm bài.
