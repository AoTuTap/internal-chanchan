# Knowledge chung của Chan Chan

Đọc trang này khi bắt đầu một phiên làm việc về Chan Chan. Dùng các liên kết bên dưới để tìm chi tiết đúng với phần đang thay đổi. Khi thông tin cũ lệch với code hoặc kiểm tra thực tế, xác minh trước rồi cập nhật lại tài liệu trong cùng thay đổi.

## Trạng thái hiện tại

| Chủ đề | Trạng thái | Tra cứu |
| --- | --- | --- |
| Backend | Organization và Catalog chạy độc lập bằng Java 21, Spring Boot và Maven. Mỗi service dùng một tệp H2 local trong base hiện tại. | [Source và lệnh chạy](README.md#source-hiện-có) |
| DDD | Mỗi service có năm module Maven domain, application, api, infrastructure và starter. Kiểm tra ArchUnit và API nằm trong starter. | [Quy tắc backend](AGENTS.md#cấu-trúc-backend-và-abstraction) |
| Phạm vi | Tài chính, Bán hàng, Báo cáo, Social và Design. MVP ưu tiên Tài chính và Bán hàng. | [Phạm vi và thứ tự triển khai](README.md#phạm-vi-sản-phẩm-và-quyền-sở-hữu-dữ-liệu) |
| Giao diện và DB đích | Next.js App Router, TypeScript, Ant Design và PostgreSQL local là hướng triển khai đã ghi nhận. | [Công nghệ và vận hành local](README.md#công-nghệ-và-vận-hành-local) |
| Tích hợp | Facebook dùng Graph API. Quyền Like cần xác minh trên Page thật. Tạo ảnh có thể dùng ComfyUI local nếu phần cứng phù hợp hoặc API khi được cấu hình. | [Công nghệ và vận hành local](README.md#công-nghệ-và-vận-hành-local) |
| UI Tổng quan | Đã triển khai và chạy local bằng Next.js và Ant Design. Bố cục thu gọn, sidebar liên kết cả sáu màn hình. Bộ lọc tháng, tạo đơn nháp và chuyển trang đã kiểm tra bằng dữ liệu mẫu. | [Cách chạy web](README.md#chạy-giao-diện-web) |
| Cấu trúc frontend | Route trong app, code nghiệp vụ trong features, thành phần dùng chung trong components và lib dưới web/src. | [Cấu trúc frontend](README.md#cấu-trúc-frontend) |
| Docker local | Web, Organization và Catalog đã build và chạy bằng Compose trên các cổng local 3000, 8081 và 8082. Hai API phản hồi với ID không tồn tại và mỗi service tạo tệp H2 trong volume riêng. | [Cách chạy Docker](README.md#chạy-bằng-docker-compose) |

## Quyết định đang áp dụng

- Tên kỹ thuật trong code và URL dùng tiếng Anh. Nhãn và thông báo UI dùng tiếng Việt. [Quy tắc ngôn ngữ](AGENTS.md#ngôn-ngữ-trong-code)

- Java và Spring Boot sở hữu nghiệp vụ, dữ liệu và các tác vụ nền. Next.js là giao diện quản trị.
- Mỗi bounded context sở hữu dữ liệu của mình. Dùng interface cho repository và adapter port. Dùng abstract class trong tầng sở hữu hành vi khi các lớp con có phần thực thi chung.
- Theo giả định hiện tại, hệ thống phục vụ một người vận hành trên máy cá nhân và “suất” là đơn vị có số lượng nguyên.
- Báo cáo tách doanh thu đơn hoàn tất khỏi tiền thực thu và thực chi. Việc tính lợi nhuận cần quy tắc giá vốn và trả hàng.

## Giao diện đã chốt

- Theme desktop nền sáng, sidebar trắng, tím chàm làm màu chủ đạo và tím nhạt cho mục đang chọn.
- Màn hình Tổng quan có bộ lọc thời gian và nút Tạo đơn ở đầu trang. Dòng tiền ròng là thẻ nổi bật, cạnh Doanh thu, Thực thu và Thực chi. Biểu đồ thu chi đặt cạnh Việc cần xử lý, phía trên bảng Giao dịch gần đây.
- Dùng mẫu này làm tham chiếu cho UI Next.js. Số tiền, ngày tháng và số lượng trong ảnh là dữ liệu minh họa. [Ảnh theme đã chọn](docs/ui-demo/tong-quan-tim-cham.png)


## Lịch sử cập nhật

- **2026-12-08** — Khởi tạo knowledge chung. Ghi lại backend mẫu, ranh giới DDD, lựa chọn Next.js và phạm vi năm nhóm tính năng.
- **2026-12-08** — Người dùng chốt theme trắng và tím chàm. [Tham chiếu thiết kế](#giao-diện-đã-chốt)
- **2026-12-08** — Dựng màn hình Tổng quan theo theme đã chọn, kiểm tra bản build, đổi tháng và tạo đơn nháp trên localhost. [Cách chạy web](README.md#chạy-giao-diện-web)
- **2026-12-08** — Thu gọn Tổng quan và mở điều hướng sang năm trang xem trước. [Cách chạy web](README.md#chạy-giao-diện-web)
- **2026-12-08** — Tách hai service mẫu thành năm module Maven, chuyển JAR chạy vào starter và ghi điều kiện tạo common. [Cấu trúc backend](AGENTS.md#cấu-trúc-backend-và-abstraction)
- **2026-12-08** — Tổ chức lại frontend dưới web/src, tách route, phần dùng chung và code theo tính năng. [Cấu trúc frontend](README.md#cấu-trúc-frontend)
- **2026-12-08** — Chuẩn hóa route frontend sang tiếng Anh, giữ chuyển hướng cho URL cũ và tách định danh biểu đồ khỏi nhãn hiển thị. [Quy tắc ngôn ngữ](AGENTS.md#ngôn-ngữ-trong-code)
- **2026-12-08** — Xác định kho GitHub AoTuTap/internal-chanchan đang ở chế độ Public. Bản nháp thiết kế chưa duyệt được giữ local.
- **2026-12-09** — Thêm Docker Compose và Dockerfile đa giai đoạn cho frontend và hai service Spring Boot. [Cách chạy Docker](README.md#chạy-bằng-docker-compose)
- **2026-12-10** — Xác minh Docker Compose chạy đủ ba container, UI trả HTTP 200 và hai API trả HTTP 404 cho ID không tồn tại với tệp H2 trong từng volume. [Cách chạy Docker](README.md#chạy-bằng-docker-compose)
