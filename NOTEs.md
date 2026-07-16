# NOTES — JavaWebExam_ntqlong

Học viên: Nguyễn Trần Quang Long
Ngày bắt đầu: 13/07/2026
Branch: java-web/exam

---

## 1. Nhật ký hàng ngày

> Bắt buộc cập nhật mỗi ngày làm việc trước khi commit (theo yêu cầu đề bài).

### Day 1 — 13/07

- **Đã làm:** Hoàn thành cơ bản 2 modules Owner và Pet service
- **Khó khăn:** Chưa có khó khăn nào đáng kể, đang phân vân giữ việc xóa mềm hoặc validate không cho xóa nếu tồn tại bản ghi ở các bảng có quan hệ. Tạm thời chưa apply Spring security nên chưa mã hóa mật khẩu khi lưu vào DB.
- **Cách giải quyết:** ...
- **Commit:** `[Day 01] refs #27889 - [Training][Nguyen Tran Quang Long] Spring Boot Initial project Build base of 2 modules Owner and Pet Service`
- **Ref mục Quyết định thiết kế (nếu có):** ...

### Day 2 — 14/07

- **Đã làm:** Hoàn thành cơ bản 2 modules BoardingRecord và CareNote service
- **Khó khăn:** Không đủ thông tin để tính totalFee
- **Cách giải quyết:** Thêm cột trong boarding_records
- **Commit:** `[Day 02] refs #27889 - [Training][Nguyen Tran Quang Long] Spring Boot Build BoardingRecordService and CareNoteService. Add 2 columns to boarding_records table.`
- **Ref mục Quyết định thiết kế (nếu có):** 2.1

### Day 3 — 15/07

- **Đã làm:** Tiếp tục với hoàn thiện 3 modules cuối theo đề cho phần Backend (BoardingRecord, CareNote và Report). Cấu hình security và phân quyền các API hiện có.
- **Khó khăn:** Phân bố cho API thú cưng (E1) Việc tính percentage đang phân vân là tính ở Service hay DB.
- **Cách giải quyết:** Quyết định tính ở Service có thể handle được lỗi chia số cho 0 khi chưa có pet nào 1 cách dễ dàng hơn.
- **Commit:** `[Day 03] refs #27889 - [Training][Nguyen Tran Quang Long] Spring Boot Continue 3 modules BoardingRecords,CareNote and Report. Apply Spring security with authorization (ROLE_ADMIN, ROLE_CUSTOMER)`
- **Ref mục Quyết định thiết kế (nếu có):** 

### Day 4 — 16/07

- **Đã làm:** Thêm phân trang cho API GET all records, thêm giao diện cho admin quản lý record cơ bản.
- **Khó khăn:** Lỗi hiển thị số lượng records theo status chưa đồng bộ khi chuyển trang trên giao diện.
- **Cách giải quyết:** Chưa có cách giải quyết
- **Commit:** `[Day 04] refs #27889 - [Training][Nguyen Tran Quang Long] Spring Boot Custom Login form. UI for Boarding Record section. Call api add record. Modify get all records with pagination`
- **Ref mục Quyết định thiết kế (nếu có):**
---

## 2. Quyết định thiết kế (các phần đề không đặc tả đầy đủ)

> Đề cho phép tự thêm vào schema và tự quyết định cách làm cho các phần mơ hồ,
> miễn là **nhất quán** và **giải thích được lý do** ở đây.

### 2.1 [Không đủ thông tin để tính totalFee]

- **Vấn đề:** Database ban đầu cung cấp chưa có expected_check_out_date trong khi yêu cầu câu C4 nói rõ là "baseFee = expectedDate x pricePerDay" và lateFee sẽ dựa trên số ngày trễ.
- **Quyết định của tôi:** Thêm 2 coulumn expected_check_out_date và price_per_day vào table boarding_records
- **Lý do chọn:** Sau khi thêm mới có đầy đủ dữ kiện để tính toán theo logic nghiệp vụ của đề
- **Thay đổi schema (nếu có):** Bảng boarding_records: thêm 2 cột expected_check_out_date và price_per_day



---

## 3. Ghi chú kỹ thuật khác

- Điểm chưa hoàn thành hoặc biết còn lỗi (nếu deadline không đủ thời gian).
- ..."
