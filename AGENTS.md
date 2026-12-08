# Quy tắc cho agent

Đọc [README.md](README.md) và xác định bounded context sở hữu nghiệp vụ trước khi sửa code. Dùng thuật ngữ của context đó trong code, API và test.

## Knowledge chung

- Bắt đầu mỗi phiên bằng cách đọc [KNOWLEDGE.md](KNOWLEDGE.md) và mở các tài liệu được liên kết liên quan đến nhiệm vụ.
- Mỗi thay đổi về code, cấu hình, nghiệp vụ, kiến trúc hoặc quy trình phải có cập nhật tương ứng trong KNOWLEDGE.md trước khi bàn giao. Cập nhật trạng thái hiện hành, tài liệu chi tiết và ghi một dòng lịch sử có ngày cùng liên kết đến phần thay đổi. Gom các sửa đổi nhỏ của cùng một nhiệm vụ vào một dòng.
- Giữ mockup và phương án thiết kế đang thử trong thư mục demo. Chỉ đưa một phương án thiết kế vào knowledge chung sau khi người dùng xác nhận đã chọn.
- Ghi phân biệt phần đã triển khai, phần đã kiểm tra, quyết định đang áp dụng và đề xuất. Khi thay đổi một quyết định, sửa mục hiện hành và giữ dòng lịch sử để tra cứu lý do. Giữ token, khóa API và thông tin khách hàng ở ngoài knowledge.

## Ngôn ngữ trong code

- Dùng tiếng Anh cho tên thư mục, tệp, package, module, class, function, biến, route, API, schema, enum, khóa dữ liệu, comment và log kỹ thuật. Dùng tiếng Việt cho nội dung hiển thị, gồm nhãn UI, thông báo, lỗi biểu mẫu và mô tả trợ năng. Logic dựa vào mã hoặc định danh ổn định.

## DDD và ranh giới service

- Mỗi context ở `services/<context>` là một ứng dụng Spring Boot chạy độc lập, có schema và dữ liệu riêng. Không thêm dependency Maven từ service này sang service khác, truy cập DB của nhau hoặc dùng chung domain model.
- `domain` chứa aggregate và bất biến nghiệp vụ, chỉ phụ thuộc Java chuẩn và các lớp cùng domain. `application` điều phối use case và khai báo repository port. Transaction ghi nhiều bước thuộc ranh giới use case.
- `api` chuyển HTTP DTO sang đầu vào use case và ánh xạ kết quả sang HTTP. `infrastructure` triển khai port và cấu hình Spring. Domain và application độc lập với HTTP, Spring và JDBC.
- Phối hợp liên service qua hợp đồng công khai. Giữ tương thích cho API `/api/v1`. Khi có tác vụ bất đồng bộ cần giao hàng tin cậy, thiết kế outbox và consumer idempotent trước khi thêm broker.
- Dùng ràng buộc DB để bảo vệ tính duy nhất khi ghi đồng thời. Khi có DB triển khai thật, thay đổi schema bằng migration tiến tới, giữ tương thích với dữ liệu hiện có.
- Khi đưa ứng dụng ra ngoài localhost, áp dụng OIDC và kiểm tra quyền trên từng use case. Nếu thêm nhiều doanh nghiệp, lấy tenant từ danh tính đã xác thực và kiểm tra cách ly dữ liệu tại repository. Đọc secrets từ cấu hình môi trường và tránh ghi secrets hoặc dữ liệu nhạy cảm vào log.

## Cấu trúc backend và abstraction

Mỗi service có POM aggregator và năm module Maven. Các module giữ package dưới `vn.chan.<context>`. Khi một tầng có nhiều nghiệp vụ, nhóm lớp theo use case hoặc adapter và giữ chiều phụ thuộc hiện tại.

| Module | Trách nhiệm |
| --- | --- |
| `domain` | Aggregate root, entity, value object, trạng thái và bất biến nghiệp vụ. Aggregate cung cấp phương thức theo hành động nghiệp vụ như `complete()`. |
| `application` | Use case và repository/client port. Use case phối hợp các bước và xác định ranh giới transaction. |
| `api` | REST controller, HTTP DTO và ánh xạ request/response. Controller gọi use case. |
| `infrastructure` | Adapter JDBC/HTTP, migration tài nguyên của service, lịch chạy tác vụ và cấu hình Spring. Adapter gọi hoặc triển khai port theo vai trò. |
| `starter` | Điểm bootstrap Spring Boot, cấu hình runtime, kiểm tra tích hợp và đóng gói JAR. Phụ thuộc `api` và `infrastructure`. |

- Chỉ thêm module `common` trong một service khi nhiều tầng thực sự dùng các kiểu hoặc tiện ích trung lập. `common` không phụ thuộc các tầng, Spring hoặc service khác.
- Dùng `abstract class` khi các lớp con thực sự có chung trạng thái hoặc thuật toán. Lớp cha đặt trong context và tầng sở hữu hành vi đó. Giữ bất biến ở constructor hoặc phương thức `final`, với điểm mở rộng `protected` hẹp.
- Dùng `interface` cho repository và tích hợp ngoài. Ví dụ `ImageGenerator` thuộc application của Design, còn `ComfyUiImageGenerator` thuộc infrastructure. Hai adapter chỉ dùng chung abstract class khi có một phần triển khai thực sự giống nhau.
- Dùng composition cho hành vi tái sử dụng giữa các mô hình và `record` cho value object bất biến phù hợp. Tránh tạo `BaseEntity`, `BaseService` hoặc `BaseController` dùng chung toàn dự án.
- Giữ package rules của ArchUnit trong mỗi service. `mvn verify` kiểm tra domain/application độc lập với framework và ngăn API, infrastructure phụ thuộc trực tiếp vào nhau.

## Quy tắc nghiệp vụ và tích hợp local

- Các tiến trình và DB mặc định chỉ lắng nghe trên localhost. Mỗi service dùng tài khoản DB riêng. Token Facebook và khóa AI lấy từ cấu hình ngoài source.
- Tiền dùng BigDecimal trong Java và NUMERIC trong DB, có đơn vị tiền tệ rõ ràng. Tách ngày phát sinh, ngày hoàn tất và ngày thực thu hoặc thực chi. Finance sở hữu khoản chi, Sales sở hữu khoản thu từ đơn. Báo cáo đọc hai nguồn qua hợp đồng và tính mỗi giao dịch đúng một lần.
- Khi xác nhận đơn, lưu bản chụp các trường cần giữ để đọc lại lịch sử. Dữ liệu khách hàng là dữ liệu nội bộ. Adapter Facebook và AI chỉ nhận những trường cần cho thao tác mà người dùng đã cấu hình.
- Social lưu múi giờ lịch đăng, trạng thái gửi và ID bài Meta. Với kết quả gửi chưa xác định, đối soát hoặc yêu cầu người dùng kiểm tra trước khi gửi lại. Bài nháp chỉ được đăng khi người dùng bấm đăng hoặc lưu lịch. Tác vụ quá hạn sau khi máy tắt phải hiển thị để người dùng quyết định.
- Design lưu phiên bản template và đầu vào dùng để tạo lại ảnh. Ảnh mặc định lưu trong thư mục dữ liệu local. Chỉ gửi prompt hoặc ảnh tham chiếu ra ngoài khi người dùng chọn nhà cung cấp từ xa cho tác vụ.

## Cấu trúc frontend

- Đặt route và layout trong `web/src/app`. Route gọi component hoặc lấy dữ liệu từ feature.
- Đặt UI, kiểu dữ liệu, hook, schema, state và API client phục vụ riêng một chức năng trong `web/src/features/<feature>`. Chuyển phần thực sự dùng lại sang `components` hoặc `lib` dưới `web/src`.
- Thành phần dùng chung độc lập với route cụ thể và dữ liệu mẫu theo nghiệp vụ. Chạy `npm --prefix web run build` khi thay đổi frontend.


## Quy trình sửa đổi

1. Xác định context sở hữu thay đổi, bất biến cần giữ và tác động lên hợp đồng hoặc dữ liệu.
2. Sửa theo một luồng nghiệp vụ từ API đến DB. Khi thay đổi hành vi, cập nhật test cho luồng thành công và lỗi nghiệp vụ tương ứng.
3. Chạy `mvn verify` ở thư mục gốc. Cập nhật README hoặc đặc tả API khi cách chạy hoặc hợp đồng thay đổi. Báo rõ phần đã kiểm tra và phần còn bỏ ngỏ.
