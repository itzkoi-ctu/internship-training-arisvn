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
- **Commit:** `[f5a2da8][Day 01] refs #27889 - [Training][Nguyen Tran Quang Long] Spring Boot Initial project Build base of 2 modules Owner and Pet Service`


### Day 2 — 14/07

- **Đã làm:** Hoàn thành cơ bản 2 modules BoardingRecord và CareNote service
- **Khó khăn:** Không đủ thông tin để tính totalFee
- **Cách giải quyết:** Thêm cột trong boarding_records
- **Commit:** `[147a3a0][Day 02] refs #27889 - [Training][Nguyen Tran Quang Long] Spring Boot Build BoardingRecordService and CareNoteService. Add 2 columns to boarding_records table.`
- **Ref mục Quyết định thiết kế (nếu có):** 2.1

### Day 3 - 15/07

- **Đã làm:** Tiếp tục với hoàn thiện 3 modules cuối theo đề cho phần Backend (BoardingRecord, CareNote và Report). Cấu hình security và phân quyền các API hiện có.
- **Khó khăn:** Phân bố cho API thú cưng (E1) Việc tính percentage đang phân vân là tính ở Service hay DB.
- **Cách giải quyết:** Quyết định tính ở Service có thể handle được lỗi chia số cho 0 khi chưa có pet nào 1 cách dễ dàng hơn.
- **Commit:** `[f0ce4f2][Day 03] refs #27889 - [Training][Nguyen Tran Quang Long] Spring Boot Continue 3 modules BoardingRecords,CareNote and Report. Apply Spring security with authorization (ROLE_ADMIN, ROLE_CUSTOMER)`
### Day 4 - 16/07

- **Đã làm:** Tiếp tục với hoàn thiện 3 modules cuối theo đề cho phần Backend (BoardingRecord, CareNote và Report). Cấu hình security và phân quyền các API hiện có.
- **Khó khăn:** Phân bố cho API thú cưng (E1) Việc tính percentage đang phân vân là tính ở Service hay DB.
- **Cách giải quyết:** Quyết định tính ở Service có thể handle được lỗi chia số cho 0 khi chưa có pet nào 1 cách dễ dàng hơn.
- **Commit:** `[d7bdea0][Day 04] refs #27889 - [Training][Nguyen Tran Quang Long] Spring Boot Continue 3 modules BoardingRecords,CareNote and Report. Apply Spring security with authorization (ROLE_ADMIN, ROLE_CUSTOMER)`


### Day 5 - 17/07

- **Đã làm:** Rà soát và sửa các lỗi logic backend: update Owner bind sau tham số SQL, tạo tài khoản Customer có check trùng username/owner, lịch sử phiếu của Customer lọc đúng theo owner, boarding detail trả về CareNotes đầy đủ, report overview tính toán doanh thu tất cả phiếu đã trả, schema thêm unique cho `users.owner_id`. Cơ bản giao diện cho ADMIN, còn 1 số lỗi như render khi chuyển tab pet type hay record status.
- **Khó khăn:** 
- **Cách giải quyết:** 
- **Commit:** `[440882e][Day 05] refs #27889 - [Training][Nguyen Tran Quang Long] Spring Boot Fix logic in backend. Add UI for admin page`
- **Ref mục Quyết định thiết kế (nếu có):** 2.2, 2.3


### Day 6 - 21/07

- **Đã làm:** Reformat code, thêm giao diện cho Customer, thêm phân trang cho API GET Pets và Owners của admin.
- **Khó khăn:** Khi làm search pets theo name và type thì theo name không hoạt động.
- **Cách giải quyết:** Chưa giải quyết trong hôm nay.
- **Commit:** `[8bc6bb1][Day 06] refs #27889 - [Training][Nguyen Tran Quang Long] Spring Boot Reformat code. Add UI for customer. Get Pets and Owners with pagination.`


### Day 7 - 22/07

- **Đã làm:** Thay đổi package đúng định dạng, thêm ràng buộc khi tạo và update pet (ràng buộc giữ chủ nuôi và thú cưng). Thêm các field đáp ứng thay đổi yêu cầu cho DTO trả về của API getCustomerBoardingRecord (tuy nhiên logic tính baseFee, lateFee và total chưa được cập nhật theo yêu cầu mới nhất), users sẽ được deactice thông qua cột có sẵn của DB là enabled
Dùng soft delete cho owner và pet
- **Khó khăn:** Lựa chọn giữa dùng cờ boolean hay đánh dấu thời gian delete cho việc xóa mềm.
- **Cách giải quyết:** Chọn dùng deleted_at.
- **Commit:** `[4a69fde][Day 07] refs #27889 - [Training][Nguyen Tran Quang Long] Spring Boot Change root package. Update soft delete for Owner and Pet using deleted_at, user using enabled field. Update constraint in createPet and updatePet (between owner and pet). Update API getCustomerBoardingRecord. Add estimateTotalCost, remainingDays and daysBoardedSoFar.`
- **Ref mục Quyết định thiết kế (nếu có):** 2.4

### Day 8 - 23/07

- **Đã làm:** 
1. Sửa lại công thức tính phí checkout: 
- Nếu trả đúng hạn hoặc trả sớm thì `baseFee = expectedDays x pricePerday`.
- Nếu trả trễ thì `baseFee = actualDays x pricePerDay`. `lateFee` vẫn tính 20% trên số ngày trễ.
- `discountFee` được bổ sung để thể hiện mức giá theo số ngày gửi: nếu trả sớm hoặc đúng hẹn thì được discount (đủ điều kiện discount). Còn nếu trả trễ thì không được discount.
2. Mở rộng API tìm kiếm records cho admin: Lọc kết hợp `status`, `type`, `from/to`, `ownerId`.
3. Cập nhật giao diện admin:
- Thêm filter records theo type của thú cưng.
- Hiển thị discountFee cho admin trong chi tiết modal phiếu gửi.
4. Cập nhật giao diện customer:
- Tab "Phiếu đang gửi": thêm số ngày đã gửi tính đến hiện tại, số ngày còn lại đến ngày dự kiến trả, chi phí tạm tính.

- **Khó khăn:**: 
1. Logic phí trước đó bị tách rời ở nhiều nơi, nên nếu chỉ sửa một chỗ thì rất dễ lệch giữa backend, preview trên UI và data trả về từ API.
2. Một số luồng frontend cũ đang gọi preview cũ, nên phải giữ tương thích rồi mới chuyển dần sang hàm mới.
- **Cách giải quyết:**: Ưu tiên backend làm nguồn sự thật cho nghiệp vụ tính phí, sau đó mới đồng bộ helper frontend để preview khớp với backend.
- **Commit:** `[91fba9e][Day 08] refs #27889 - [Training][Nguyen Tran Quang Long] Spring Boot Change the logic to calculate checkout refer the change of requirement. Add advance search for Boarding Record (admin). Update and responsive for UI.`
- **Ref mục Quyết định thiết kế (nếu có):** 2.5


### Day 9 - 24/07

- **Đã làm:** 
1. Thêm API checkout preview cho admin khi checkout: 
- Tách logic dùng chung trong service, để preview và checkout cùng đi qua một bộ rule, preview chỉ là để admin xem trước trên UI, checkout mới thật sự là lưu DB.
2. Cập nhật API getCustomerBoardingRecord có phân trang.
3. Cập nhật giao diện admin:
- Thêm các field ở modal preview checkout cho admin
4. Sửa lại logic Xóa Owners/Pets
- Nếu Pet tồn tại trong record với `RecordStatus.BOARDING` thì không được xóa Pet lẫn Owner của Pet đó. Nếu thỏa thì Owner được xóa kèm theo tất cả thú cưng, tài khoản của Owner cũng disabled.
- **Khó khăn:**: Chưa giải quyết được là sau khi xóa Owner/Pet thì Record đó có còn được hiển thị không? nếu có hiển thị như thế nào cho hợp lí và nếu không thì doanh thu/ thống kê có đồng bộ không.
- **Cách giải quyết:**: Cần phân tích thêm về logic của hệ thống sao cho hợp lí và đồng nhất.
- **Commit:** `[39654c1][Day 09] refs #27889 - [Training][Nguyen Tran Quang Long] Spring Boot Add API for checkout preview when user open modal checkout with selected actualCheckoutDate. Add pagination for API getCustomerBoardingRecord. Update field for admin UI in checkout modal. Change logic delete Owners or Pets, add constraint between Pets and Records.`



### Day 10 - 27/07

- **Đã làm:** 
1. Phân trang cho lịch sử phiếu gửi của Customer.

2. Tách riêng DTO PetRequest cho Create và Update
3. Điều chỉnh về response của api dashboard và report
- Dashboard nên hiện những thông tin hiện tại của hệ thống để Admin có thể nắm bắt nhanh tình trạng hiện tại của cửa hàng như: số lượng phiếu đang gửi, số lượng checkin/checkout hôm nay, số phiếu hiện đang trễ, và thêm các button quick start như thêm chủ/thú/phiếu mới.
- Report thì mang tính tổng thể cho thống kê, báo cáo số liệu nên sẽ có biểu đồ phân tích từng năm theo quý/tháng, các số liệu phân tích như tỉ lệ trả trễ, lưu trú trung bình.
4. Thêm logic cho những record có liên quan đến Pet/Owner đã bị xóa:
- Record vẫn được dùng cho tính doanh thu nhưng sẽ response DTO thêm field isPetDeleted và isOwnerDeleted cho Người dùng biết là phiếu gửi này bao gồn Pet đã bị xóa.
5. Bổ sung về logic xóa owner:
- Khi xóa đánh dấu thêm cho field phone 1 sub fix : phone_del_ownerId, hỗ trợ việc đăng ký lại số điện thoại này vì hiện tại phone đang là unique.
- **Khó khăn:**: 
- **Cách giải quyết:**: 
- **Commit:** `[Day 10] refs #27889 - [Training][Nguyen Tran Quang Long] Spring Boot Pagination for Customer Boarding Page. Separate the PetRequest DTO for Create and Update. Adjusting the response of the dashboard and report  API. Add logic for records related to Pet/Owner that have been deleted. Addition about the owner deletion logic: When deleting, also mark the phone field with a suffix: phone_del_ownerId, to support re-registering this phone number since the phone is currently unique.`

---

## 2. Quyết định thiết kế


### 2.1 Không đủ thông tin để tính totalFee

- **Vấn đề:** Database ban đầu cung cấp chưa có expected_check_out_date trong khi yêu cầu câu C4 nói rõ là "baseFee = expectedDate x pricePerDay" và lateFee sẽ dựa trên số ngày trễ.
- **Quyết định của tôi:** Thêm 2 coulumn expected_check_out_date và price_per_day vào table boarding_records
- **Lý do chọn:** Sau khi thêm mới có đầy đủ dữ kiện để tính toán theo logic nghiệp vụ của đề
- **Thay đổi schema (nếu có):** Bảng boarding_records: thêm 2 cột expected_check_out_date và price_per_day

### 2.2 1 owner chỉ nên có 1 customer account

- **Vấn đề:**: Nếu không khóa 1 owner có thể tạo nhiều tài khoản customer 
- **Quyết định của tôi:** Thêm unique cho `users.owner_id` va check ở service trước khi tạo account.
- **Lý do chọn:** Đúng với nghiệp vụ "tạo User ROLE_CUSTOMER, liên kết với Owner".

### 2.3. Revenue overview

- **Vấn đề:**: Tổng doanh thu overview không nên bị giới hạn theo năm hiện tại nếu dữ liệu demo nằm ở năm khác.
- **Quyết định của tôi:**  Overview tính tổng doanh thu tất cả thời gian; chart doanh thu vẫn lọc theo year.
- **Lý do chọn:** Dashboard ổn định hơn và không bị 0 khi data ở năm trước.
### 2.4. Soft delete với deleted_at

- **Vấn đề:**: Việc hard delete gây conflict dữ liệu vì database có nhiều quan hệ liên quan đến owner và pet.
- **Quyết định của tôi:**  Thêm deleted_at vào 2 tables là pets và owners đánh dấu record có bị xóa chưa, khi nào.
- **Lý do chọn:** Tránh lỗi dữ liệu và phục vụ recovery nếu cần.
### 2.5. Bổ sung field để tính discount

- **Vấn đề:**: Bổ sung dữ liệu cho records sau khi thêm logic giảm giá.
- **Quyết định của tôi:**  Bổ sung field `discountFee` vào DB và response để API trả về đầy đủ dữ liệu phí.
- **Lý do chọn:** Mỗi record sau khi đã tính total thì sẽ có mức discount khác nhau phụ thuộc vào số ngày gửi nên phải lưu lại field này.
---

## 3. Ghi chú kỹ thuật khác

- 23/07: Preview Checkout Modal chưa tính được linh hoạt theo số ngày gửi, trang Phiếu gửi của admin chưa lọc được theo ownerId. (Closed: Đã giải quyết ở Day 09)
- 24/07: Chưa có pagination cho Lịch sử gửi của Customer trên UI, chưa chốt logic sau khi xóa Owners và Pets sẽ xử lí Records liên quan như thế nào. (Closed: Đã giải quyết ở Day 10)