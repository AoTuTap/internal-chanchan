# Chan Chan

Ứng dụng quản trị chạy trên máy cá nhân, gồm tài chính, bán hàng, báo cáo, quản lý Facebook Page và thiết kế ảnh bằng AI.

[Knowledge chung](KNOWLEDGE.md) ghi trạng thái dự án và các quyết định đang áp dụng.

## Source hiện có

| Bounded context | Sở hữu dữ liệu | API | Cổng local |
| --- | --- | --- | --- |
| Organization | Phòng ban, mã phòng ban duy nhất | `POST /api/v1/departments`, `GET /api/v1/departments/{id}` | 8081 |
| Catalog | Sản phẩm, SKU duy nhất | `POST /api/v1/products`, `GET /api/v1/products/{id}` | 8082 |

Hai ứng dụng dùng Java 21, Spring Boot 3.5.16, Spring MVC, Spring JDBC và Maven multi-module. Mỗi service là một Maven aggregator với năm module `domain`, `application`, `api`, `infrastructure` và `starter`. `starter` ghép các adapter và đóng gói JAR riêng cho service. `api` và `infrastructure` phụ thuộc `application`, còn `application` phụ thuộc `domain`. Mỗi service có tệp H2 riêng. [Yêu cầu môi trường Spring Boot](https://docs.spring.io/spring-boot/3.5/system-requirements.html)

[AGENTS.md](AGENTS.md) quy định quyền sở hữu dữ liệu, chiều phụ thuộc, cách thay đổi hợp đồng và quy trình kiểm tra. Maven build hai ứng dụng, còn test kiểm tra hợp đồng HTTP và hành vi lưu dữ liệu của từng service.

## Chạy bằng Docker Compose

Khởi động Docker Desktop ở chế độ Linux containers. Từ thư mục gốc:

```powershell
docker compose up --build -d
docker compose ps
```

| Service | Địa chỉ local |
| --- | --- |
| Giao diện | [http://127.0.0.1:3000](http://127.0.0.1:3000) |
| Organization | `http://127.0.0.1:8081/api/v1/departments` |
| Catalog | `http://127.0.0.1:8082/api/v1/products` |

Nếu bản Next.js chạy trực tiếp đang chiếm cổng 3000, đặt `$env:WEB_HOST_PORT = '3001'` trước khi chạy Compose và mở cổng 3001. Có thể đổi cổng host API bằng `ORGANIZATION_HOST_PORT` và `CATALOG_HOST_PORT`.

Hai service Java dùng H2 riêng trong volume Docker. Dữ liệu tạo trong container được giữ sau `docker compose down` và độc lập với tệp H2 của bản chạy trực tiếp. Giao diện hiện dùng dữ liệu mẫu. Xem log bằng `docker compose logs -f` và dừng bằng `docker compose down`. [Tài liệu Docker Compose](https://docs.docker.com/reference/cli/docker/compose/)


## Chạy giao diện web

Giao diện Next.js nằm trong `web/`. Dùng Node.js 24 và chạy từ thư mục gốc:

```powershell
npm --prefix web ci
npm --prefix web run dev
```

Mở [Chan Chan](http://127.0.0.1:3000). Menu mở được Tổng quan (`/`), Tài chính (`/finance`), Bán hàng (`/sales`), Báo cáo (`/reports`), Mạng xã hội (`/social`) và Thiết kế (`/design`). Các trang dùng dữ liệu mẫu. Tổng quan có bộ lọc tháng và biểu mẫu đơn nháp lưu trong phiên. Để chạy bản production, dùng `npm --prefix web run build` rồi `npm --prefix web run start`.


## Cấu trúc frontend

Code Next.js nằm dưới `web/src/`. Dùng import `@/...` để tham chiếu trong `src`.

| Thư mục | Trách nhiệm |
| --- | --- |
| `app/` | Route, layout, metadata và CSS toàn cục. Route lấy nội dung từ feature. |
| `features/` | Code và dữ liệu riêng của Overview, Finance, Sales, Reports, Social và Design. Hook, schema, state và API client riêng đặt trong feature khi cần. |
| `components/` | Thành phần dùng qua nhiều màn hình, hiện có sidebar và bảng xem trước. |
| `lib/` | Hàm tiện ích dùng chung, hiện có định dạng VND. |


## Chạy backend trên Windows

Cần JDK 21 và Maven 3.9. Từ thư mục gốc, chạy:

```powershell
mvn verify
```

Mở hai terminal ở thư mục gốc, chạy mỗi dòng trong một terminal:

```powershell
java -jar services/organization/starter/target/organization-0.1.0-SNAPSHOT.jar
java -jar services/catalog/starter/target/catalog-0.1.0-SNAPSHOT.jar
```

Trong terminal thứ ba:

```powershell
$department = Invoke-RestMethod -Method Post -Uri 'http://127.0.0.1:8081/api/v1/departments' -ContentType 'application/json' -Body '{"code":"OPS","name":"Operations"}'
Invoke-RestMethod "http://127.0.0.1:8081/api/v1/departments/$($department.id)"

$product = Invoke-RestMethod -Method Post -Uri 'http://127.0.0.1:8082/api/v1/products' -ContentType 'application/json' -Body '{"sku":"BOX-001","name":"Shipping box"}'
Invoke-RestMethod "http://127.0.0.1:8082/api/v1/products/$($product.id)"
```

API trả `201` và header `Location` khi tạo thành công, `400` cho dữ liệu sai, `409` khi trùng mã và `404` khi không tìm thấy ID. Mã và SKU được chuẩn hóa sang chữ hoa. Dữ liệu local được lưu dưới `./data` theo thư mục chạy JAR. Mặc định hai ứng dụng chỉ lắng nghe trên localhost. Base hiện chạy thử nội bộ và API chưa có xác thực.

## Phạm vi sản phẩm và quyền sở hữu dữ liệu

Chan Chan phục vụ một người vận hành trên máy cá nhân. Giao diện, backend, cơ sở dữ liệu, tệp ảnh và bản sao lưu chạy hoặc lưu trên máy này. Các tích hợp mạng được bật theo từng tính năng.

| Nhóm tính năng | Sở hữu và thực hiện | Phạm vi đầu tiên |
| --- | --- | --- |
| Tài chính (Finance) | Phiếu nhập hàng, khoản chi, danh mục chi phí, nguồn tiền | Nhập ngày, nhà cung cấp, mặt hàng, số lượng, đơn giá, số tiền đã chi, nguồn tiền (tiền mặt hoặc tài khoản) và ghi chú. Cho phép ghi chi phí ngoài nhập hàng. |
| Bán hàng (Sales) | Hồ sơ khách hàng, đơn hàng, trạng thái đơn và lịch sử thu tiền | Nhập tên, địa chỉ, số suất, đơn giá, ngày bán và số tiền đã thu. Lưu giá và địa chỉ giao tại thời điểm bán để việc sửa hồ sơ khách hàng giữ được lịch sử đơn. |
| Báo cáo | Chỉ số tính từ API đọc của Finance và Sales | Lọc theo thời gian, xem doanh thu đơn hoàn tất, tiền thực thu, chi phí, số suất bán và dòng tiền ròng. Tính dòng tiền ròng bằng tiền thực thu trừ tiền thực chi. |
| Social | Facebook Page, bài nháp, lịch đăng và nhật ký tương tác | Soạn bài chữ hoặc ảnh, hẹn giờ, theo dõi kết quả, xem và trả lời bình luận. Kiểm tra quyền Like trên Page thật trước khi bật tự động. |
| Design | Mẫu prompt có phiên bản, yêu cầu tạo ảnh và thư viện ảnh | Người dùng chọn mẫu, điền biến, xem prompt, tạo ảnh, lưu ảnh local và chọn ảnh để đưa vào bài nháp Social. |

Catalog tiếp tục quản lý danh mục sản phẩm. Mỗi dòng đơn bán tham chiếu sản phẩm khi có danh mục và lưu tên, đơn vị, số lượng, đơn giá của lần bán. Tạm hiểu “suất” là đơn vị bán có số lượng nguyên. Nguồn tiền và danh mục chi là hai trường riêng để có thể lọc một khoản chi theo cả hai chiều.

Báo cáo lấy doanh thu theo ngày hoàn tất đơn và dòng tiền theo ngày thu hoặc chi. Một phiếu nhập có thể gắn với nhiều lần thanh toán. Phần tiền đã chi được tổng hợp từ các lần thanh toán đó. Khi bắt đầu tính lợi nhuận, cần định nghĩa giá vốn của hàng đã bán và nghiệp vụ trả hàng.

## Công nghệ và vận hành local

| Hạng mục | Đề xuất |
| --- | --- |
| Giao diện | Next.js App Router, TypeScript và Ant Design. Giao diện gọi REST API của Spring Boot. Một địa chỉ localhost cho các màn hình nghiệp vụ. |
| Backend | Java 21, Spring Boot, REST. Giữ microservice theo bounded context và triển khai từng service khi có nghiệp vụ. Báo cáo ban đầu tổng hợp từ API đọc. |
| Cơ sở dữ liệu | Một PostgreSQL local qua Docker Compose, database và tài khoản riêng cho từng service. Dùng Flyway để quản lý schema và sao lưu dump kèm thư mục ảnh. |
| Facebook | Meta Graph API với token của Page được quản lý. Ghi lịch và trạng thái vào DB. Nếu máy tắt hoặc mất mạng, tác vụ local sẽ chờ đến khi máy chạy lại và hiển thị trạng thái quá hạn. [Tài liệu Page Feed](https://developers.facebook.com/docs/graph-api/reference/page/feed/) |
| Tạo ảnh | Adapter HTTP cho ComfyUI local nếu phần cứng phù hợp. Có thể cấu hình adapter AI qua API nếu chấp nhận gửi prompt và ảnh tham chiếu đã chọn tới nhà cung cấp. Lịch sử và ảnh kết quả được lưu trên máy. |

## Thứ tự triển khai

1. Dựng PostgreSQL local và màn hình nhập **Finance + Sales**. Kiểm tra luồng ghi khoản nhập, tạo đơn và ghi nhận thu tiền.
2. Thêm dashboard theo ngày và tháng. Đối chiếu doanh thu, tiền thực thu và chi phí với giao dịch gốc.
3. Thêm Design với một mẫu prompt có biến và thư viện ảnh. Kiểm tra máy trước khi chọn mô hình tạo ảnh local.
4. Thêm Social cho một Page, bắt đầu bằng bài nháp và đăng theo lịch, rồi xác minh quyền xử lý bình luận và Like qua Graph API.
