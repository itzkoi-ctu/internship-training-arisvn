# NOTES — JavaWebPractice_NguyenTranQuangLong

**Học viên:** Nguyễn Trần Quang Long  
**Ngày bắt đầu:** 29/06/2026  
**Branch:** `java-web/practice-1`  

---

## 1. Nhật ký hàng ngày

> Bắt buộc cập nhật mỗi ngày làm việc trước khi commit (theo yêu cầu đề bài).

### Day 1 — 29/06
- **Đã làm:** Khởi tạo project Spring Boot. Thiết kế và triển khai các API CRUD cơ bản cho thực thể Plant (Create, Read All, Read by name, Update).
- **Khó khăn:** Setup cấu trúc thư mục ban đầu và định hình endpoint chuẩn RESTful.
- **Cách giải quyết:** Áp dụng mô hình chuẩn của Spring Boot (Controller - Service).
- **Commit:** - `refs #27889 - [Training][Nguyen Tran Quang Long] Spring Boot Initial practice 1 project`
  - `refs #27889 - [Training][Nguyen Tran Quang Long] Spring Boot Add API to create plant (POST /api/plants)`
  - `refs #27889 - [Training][Nguyen Tran Quang Long] Spring Boot Add API to get all plants (GET /api/plants)`
  - `refs #27889 - [Training][Nguyen Tran Quang Long] Spring Boot Add API to get plant by name (GET /api/plants/{name})`
  - `refs #27889 - [Training][Nguyen Tran Quang Long] Spring Boot Add API to update plant (PUT /api/plants)`

### Day 2 — 30/06
- **Đã làm:** Hoàn thiện API xóa, tìm kiếm, lọc (filter) và sắp xếp (sort) cây. Bổ sung trường `quantity` cho Plant và viết các API nâng cao (lấy cây đắt nhất, tính giá trị tồn kho). Xử lý exception khi không tìm thấy Category.
- **Khó khăn:** Lúc đầu thiết kế DB thiếu trường lưu số lượng tồn kho nên không tính toán được nghiệp vụ kinh doanh. 
- **Cách giải quyết:** Cập nhật lại Model/Entity thêm `quantity` và mapping lại xuống DB.
- **Commit:** - `refs #27889 - [Training][Nguyen Tran Quang Long] Spring Boot Handle category not found exception when create plant`
  - `refs #27889 - [Training][Nguyen Tran Quang Long] Spring Boot Add API to delete plant by name (DELETE /api/plants/{name})`
  - `refs #27889 - [Training][Nguyen Tran Quang Long] Spring Boot Add API search by name, filter by category (GET /api/plants/search)`
  - `refs #27889 - [Training][Nguyen Tran Quang Long] Spring Boot Add API sort plant list (GET /api/plants/sort)`
  - `refs #27889 - [Training][Nguyen Tran Quang Long] Spring Boot Add quanity field in Plant model Add API for find the most expensive plant...`
- **Ref mục Quyết định thiết kế:** Xem mục 2.2

### Day 3 — 01/07
- **Đã làm:** Gỡ bỏ thư viện Lombok. Thêm API xóa cây theo category. Bắt đầu xây dựng API lấy thống kê tổng hợp (`/stats`) và xử lý validate định dạng ngày tháng.
- **Khó khăn:** Input ngày tháng từ FE truyền lên dễ bị sai định dạng chuẩn gây lỗi crash backend.
- **Cách giải quyết:** Bắt exception ở mức Global và quy định format chuỗi date chặt chẽ ở DTO.
- **Commit:** - `refs #27889 - [Training][Nguyen Tran Quang Long] Spring Boot Remove lombok Add API to delete plants by category (/api/plants/category)`
  - `refs #27889 - [Training][Nguyen Tran Quang Long] Spring Boot Add API to return the stats of plants (GET /api/plants/stats) Handle exception...`

### Day 4 — 02/07
- **Đã làm:** Thêm API mô phỏng nghiệp vụ bán cây (`/sell`). Bắt đầu công việc phía Frontend: dùng Vanilla JS Fetch API để kéo danh sách cây.
- **Khó khăn:** Lần đầu tích hợp giao diện HTML/JS thuần (không dùng framework) kết nối với Backend, bị lỗi liên quan đến xử lý bất đồng bộ.
- **Cách giải quyết:** Sử dụng hàm `async/await` kết hợp với wrapper `api()` để hứng kết quả trả về.
- **Commit:** - `refs #27889 - [Training][Nguyen Tran Quang Long] Spring Boot Add API to sell plant (/api/plants/sell)`
  - `refs #27889 - [Training][Nguyen Tran Quang Long] Spring Boot Try to fetch plants list from API`

### Day 5 — 03/07
- **Đã làm:** Cấu hình Spring Security cơ bản (Thêm User, AuthService). Hoàn thiện việc kéo data tìm kiếm và sắp xếp lên giao diện.
- **Khó khăn:** Tích hợp bộ lọc (filter) động nhiều tham số cùng lúc (keyword, priceMin, priceMax...).
- **Cách giải quyết:** Dùng `URLSearchParams` ở Frontend để tự động nối chuỗi Query String gửi xuống Backend.
- **Commit:** - `refs #27889 - [Training][Nguyen Tran Quang Long] Spring Boot Add User, AuthService using Spring security`
  - `refs #27889 - [Training][Nguyen Tran Quang Long] Spring Boot Fetch API Search and Sort plants list`

### Day 6 — 06/07
- **Đã làm:** Nối thông luồng API Create và Update từ form Modal UI xuống CSDL.
- **Khó khăn:** Lỗi không gửi được request body chứa category dạng chữ (do FE) xuống categoryId dạng số (BE).
- **Cách giải quyết:** Chuyển đổi cách truyền data, FE gửi `categoryCode`, BE truy vấn lấy `Category` thực để map ID trước khi lưu.
- **Commit:** - `refs #27889 - [Training][Nguyen Tran Quang Long] Spring Boot Connect Add and Update Plant API from UI`

### Day 7 — 07/07
- **Đã làm:** Hoàn thiện API xóa cây trên UI. Nâng cấp trọng điểm: Chuyển đổi hệ thống sang phân trang Server-side (có kèm filter/sort). Đưa dữ liệu API `/stats` lên hiển thị ở Header UI.
- **Khó khăn:** Khi phân trang, kết quả `totalElements` trả về sai (lớn hơn thực tế) do câu `COUNT` bị lệch điều kiện `WHERE` so với câu `SELECT` danh sách.
- **Cách giải quyết:** Đồng bộ hóa lại các tham số `@Param` trong MyBatis Mapper và đảm bảo block `<where>` giống hệt nhau.
- **Commit:** - `refs #27889 - [Training][Nguyen Tran Quang Long] Spring Boot FE call API to delete plant by name`
  - `refs #27889 - [Training][Nguyen Tran Quang Long] Spring Boot Add pagination to API get plants with filter and sort Call API to get Plant stats`
- **Ref mục Quyết định thiết kế:** Xem mục 2.1

### Day 8 — 08/07
- **Đã làm:** Hoàn thiện Phân quyền (Authorization) với AdminController. Tách riêng giao diện cho `ROLE_USER` (chỉ xem/mua) và `ROLE_ADMIN`. Refactor kiến trúc sang Clean Architecture (tách tầng Repository). Nâng cấp UI: vẽ biểu đồ Chart.js tự động và kéo danh mục động vào Dropdown.
- **Khó khăn:** Frontend JS không tự động Redirect được khi đăng nhập thành công bằng Spring Security (do giới hạn của Fetch API), và việc phân quyền ẩn/hiện nút trên UI gặp khó khăn vì JS không đọc được Session.
- **Cách giải quyết:** Backend trả về JSON chứa `redirectUrl` để JS tự bẻ lái. Thêm hàm `fetchCurrentUser()` để kiểm tra quyền và dùng lệnh điều kiện để render nút trên UI.
- **Commit:** - `refs #27889 - [Training][Nguyen Tran Quang Long] Spring Boot Add AdminController for Authorize`
  - `refs #27889 - [Training][Nguyen Tran Quang Long] Spring Boot Refactor exception handler Add page for ROLE_USER`
  - `refs #27889 - [Training][Nguyen Tran Quang Long] Spring Boot Refactor to clean architecture (add repository layer)`
  - `refs #27889 - [Training][Nguyen Tran Quang Long] Spring Boot Restyle hero section Add chart for plant stat`
  - `refs #27889 - [Training][Nguyen Tran Quang Long] Spring Boot Get category from API`
- **Ref mục Quyết định thiết kế:** Xem mục 2.3
### Day 9 — 09/07
- **Đã làm:** Sửa lỗi hiển thị biểu đồ (chart) và dropdown danh mục (category) trong form thêm/sửa khi gọi dữ liệu từ API. Cập nhật chức năng "Lọc theo danh mục" (Filter) để sử dụng dữ liệu động từ API. Nâng cấp bảo mật: cấu hình sử dụng `BCryptEncoder` để băm (hash) mật khẩu. Cập nhật giao diện (UI): bổ sung nút "Mua" dành riêng cho `ROLE_USER`, thay đổi phần hiển thị hero banner sang dạng slider, và bổ sung logic đếm tổng số lượng (total items) cho API thống kê.
- **Khó khăn:** Lỗi biểu đồ render sai hoặc không lên dữ liệu do bất đồng bộ (JS vẽ biểu đồ trước khi API kịp trả về data thống kê). Khi áp dụng `BCryptEncoder`, các tài khoản đã tồn tại trong Database không thể đăng nhập do mật khẩu cũ lưu dưới dạng plain-text không khớp với chuẩn mã hóa mới.
- **Cách giải quyết:** Xử lý lại luồng gọi API ở Frontend (sử dụng `async/await` hoặc `.then()`), đảm bảo chỉ khởi tạo Chart.js sau khi dữ liệu đã được fetch về thành công. Đăng ký Bean `BCryptPasswordEncoder` trong cấu hình Spring Security và tạo lại dữ liệu test (hoặc viết script update) để mã hóa mật khẩu cho các tài khoản cũ trong Database.
- **Commit:** - `refs #27889 - [Training][Nguyen Tran Quang Long] Spring Boot Fix chart render when data from api GET stat Fix category dropdown in edit and add plant form`
  - `refs #27889 - [Training][Nguyen Tran Quang Long] Spring Boot Change render Filter by category use data from API`
  - `refs #27889 - [Training][Nguyen Tran Quang Long] Spring Boot Change PasswordEncoder use BCryptEncoder to hash password Add buy button for ROLE_USER in UI`
  - `refs #27889 - [Training][Nguyen Tran Quang Long] Spring Boot Change display hero to slider Count total items for API stat`

### Day 10 — 10/07
- **Đã làm:** - Hoàn thiện Backend: Viết bộ API quản lý giỏ hàng (`/api/carts/...`) và API Thanh toán (`/api/checkout`) với logic trừ tồn kho nguyên tử (atomic update).
  - Tích hợp UI Giỏ hàng: Thêm Modal giỏ hàng, hiển thị số lượng cây trên badge (Header), và logic thêm/sửa/xóa item trực tiếp trên UI mà không cần tải lại trang.
  - Fix lỗi trải nghiệm người dùng (UX): Đồng bộ hiển thị số lượng tồn kho khả dụng trong Modal chi tiết, xử lý lỗi `null` ID khi bấm nút và lỗi `Cannot set properties of null` ở các nút bấm khi gọi API bất đồng bộ.
  - Cập nhật SQL script để hỗ trợ bảng `cart`, `cart_items`, `orders`, `order_details`.
- **Khó khăn:**
  - Race condition: Rủi ro bán quá số lượng (overselling) khi nhiều user cùng mua cây cuối cùng.
  - Bất đồng bộ UI: Giá trị hiển thị "tồn kho" trong Modal chi tiết bị lệch giữa kho gốc và kho khả dụng.
  - Lỗi Context: Nút bấm bị mất thuộc tính `disabled` do cơ chế `async/await` làm mất ngữ cảnh `e.currentTarget`.
- **Cách giải quyết:**
  - Áp dụng `@Transactional` và cập nhật SQL kiểu `UPDATE ... SET quantity = quantity - ? WHERE quantity >= ?` để chặn race condition tại database level.
  - Tính toán `availableStock = plant.quantity - inCartQty` làm nguồn dữ liệu duy nhất cho cả Modal để đồng bộ 100%.
  - Lưu tham chiếu nút bấm vào biến cục bộ `const btn = e.currentTarget` ngay đầu hàm `async` để giữ ngữ cảnh trước khi gọi `await`.
- **Commit:** - `refs #27889 - [Training][Nguyen Tran Quang Long] Spring Boot Add API for Cart logic: add item to cart, update item quantity, get cart summary`
  - `refs #27889 - [Training][Nguyen Tran Quang Long] Spring Boot Connect API to get cart items and add items to UI`
  - `refs #27889 - [Training][Nguyen Tran Quang Long] Spring Boot Fix error display quantity in detail modal`
  - `refs #27889 - [Training][Nguyen Tran Quang Long] Spring Boot Update SQL script`
---

## 2. Quyết định thiết kế (các phần đề không đặc tả đầy đủ)

> Schema và quyết định cách làm.
> Miễn là **nhất quán** và **giải thích được lý do** ở đây.

### 2.1 Thiết kế API Phân trang kết hợp Wrapper

- **Vấn đề:** Khi nâng cấp lên phân trang Server-side, Response mặc định bị bọc hai lớp dư thừa dạng `data: { items: [...] }`.
- **Quyết định của em:** Áp dụng kỹ thuật Flatten Response (Làm phẳng JSON). Tạo ra class `PageResponse` kế thừa từ `ApiResponse` gốc, đưa `totalPages` và `totalElements` ra cùng cấp với field `data`.
- **Lý do chọn:** Tuân thủ chuẩn thiết kế RESTful gọn gàng, giảm độ sâu lồng ghép Object, giúp Frontend dễ dàng bóc tách dữ liệu bằng `result.data` trực tiếp mà không sinh mã rác.

### 2.2 Bổ sung logic Quản lý Tồn kho (Inventory)

- **Vấn đề:** Ban đầu hệ thống chỉ hiển thị thông tin cây cảnh tĩnh, không phản ánh được nghiệp vụ bán hàng thực tế.
- **Quyết định của em:** Bổ sung cột `quantity` (Tồn kho) vào bảng `plants`. Viết riêng API `/api/plants/sell` mô phỏng hành vi mua hàng.
- **Lý do chọn:** Để hỗ trợ luồng giao dịch E-commerce. Hành vi mua hàng sẽ giúp trừ số lượng trực tiếp và là tiền đề thu thập dữ liệu time-series cho việc phân tích, dự báo cung cầu chuỗi cung ứng sau này.
- **Thay đổi schema (nếu có):** Thêm cột `quantity` (kiểu Integer) vào bảng `plants`. Đặt giá trị default = 0 nếu không nhập.

### 2.3 Xử lý Phân quyền Stateful (Session) trên Frontend tách rời

- **Vấn đề:** Dự án dùng Vanilla JS (tách rời HTML hoàn toàn) kết hợp Fetch API, việc Spring Security dùng lệnh `forward` hoặc `redirect` mặc định bên trong Java sẽ gây ra lỗi trên trình duyệt.
- **Quyết định của em:** Cấu hình `SecurityFilterChain` ở Backend để không Redirect thực tế, mà trả về một chuỗi JSON chứa `redirectUrl`. Ở Frontend, mở API `/api/auth/me` để lấy Roles lưu vào State `isAdmin`.
- **Lý do chọn:** Giữ vững kiến trúc Stateful an toàn của Spring Boot, nhưng trao quyền chủ động điều hướng và thao tác vẽ UI (ẩn/hiện các nút Thêm/Sửa/Xóa) cho Client-side xử lý dựa trên role. Tạo hai trang HTML tĩnh biệt lập (`index.html` cho Admin và `plants.html` cho User) để triệt tiêu hoàn toàn khả năng người dùng mạo danh Admin trên UI.

---

## 3. Ghi chú kỹ thuật khác

- **Về Component Biểu đồ (Chart.js):** Thay vì gọi một API rời rạc để vẽ biểu đồ, dự án đã tái sử dụng trực tiếp API `GET /api/plants/stats` (chứa mảng phân bổ theo từng Category) để làm Data Source, giúp tối ưu số lượng request mạng và đảm bảo dữ liệu luôn đồng bộ real-time khi có cây thêm/xóa.