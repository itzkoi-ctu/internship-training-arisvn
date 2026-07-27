package training.javaweb.exam.controller;

import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import training.javaweb.exam.dto.request.BoardingRecordRequest;
import training.javaweb.exam.dto.response.ApiResponse;
import training.javaweb.exam.service.IBoardingRecordsService;

import java.time.LocalDate;

@RestController
@RequestMapping("${api.prefix}/boardings")
public class BoardingRecordController {
    @Autowired
    private IBoardingRecordsService boardingRecordsService;

    @PostMapping("/admin")
    public ResponseEntity<ApiResponse> createRecord(@RequestBody @Valid BoardingRecordRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(new ApiResponse<>(HttpStatus.CREATED.value(), "Tạo phiếu gửi thành công", boardingRecordsService.createRecord(request)));
    }

    @GetMapping("/admin/{id}/boarding")
    public ResponseEntity<ApiResponse> getRecordDetail(@PathVariable Long id) {
        return ResponseEntity.ok(new ApiResponse<>(HttpStatus.OK.value(), "Lấy thông tin phiếu gửi chi tiết thành công", boardingRecordsService.getBoardingDetail(id)));
    }

    @GetMapping("/admin/{id}/checkout-preview")
    public ResponseEntity<ApiResponse> previewCheckout(
            @PathVariable Long id,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate actualCheckoutDate
    ) {
        return ResponseEntity.ok(new ApiResponse<>(HttpStatus.OK.value(), "Lấy dữ liệu preview thành công", boardingRecordsService.previewCheckout(id, actualCheckoutDate)));
    }

    @PutMapping("/admin/{id}/checkout")
    public ResponseEntity<ApiResponse> checkoutRecord(
            @PathVariable Long id,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate actualCheckoutDate
    ) {
        return ResponseEntity.ok(new ApiResponse<>(HttpStatus.OK.value(), "Trả thú cưng thành công", boardingRecordsService.checkout(id, actualCheckoutDate)));
    }

    @GetMapping("/admin/search")
    public ResponseEntity<ApiResponse> searchRecord(
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) String type,
            @RequestParam(required = false) Long ownerId,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate fromDate,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate toDate,
            @RequestParam(required = true, defaultValue = "1") int page,
            @RequestParam(required = true, defaultValue = "5") int size
    ) {
        return ResponseEntity.ok(new ApiResponse<>(
                HttpStatus.OK.value(),
                "Lấy danh sách phiếu thành công",
                boardingRecordsService.searchRecords(status, keyword, type, ownerId, fromDate, toDate, page, size)
        ));
    }

    @GetMapping("/customer/boarding")
    public ResponseEntity<ApiResponse> getCustomerBoardingHistory(
            Authentication authentication,
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false, defaultValue = "1") Integer page,
            @RequestParam(required = false, defaultValue = "10") Integer size

    ) {
        return ResponseEntity.ok(new ApiResponse<>(HttpStatus.OK.value(), "Lấy lịch sử phiếu gửi thành công", boardingRecordsService.getCustomerRecords(authentication, status, keyword, page, size)));
    }
}
