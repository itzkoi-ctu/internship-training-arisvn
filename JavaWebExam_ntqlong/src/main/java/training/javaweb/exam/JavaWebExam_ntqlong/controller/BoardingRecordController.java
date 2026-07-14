package training.javaweb.exam.JavaWebExam_ntqlong.controller;

import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import training.javaweb.exam.JavaWebExam_ntqlong.dto.request.BoardingRecordRequest;
import training.javaweb.exam.JavaWebExam_ntqlong.dto.response.ApiResponse;
import training.javaweb.exam.JavaWebExam_ntqlong.service.IBoardingRecordsService;

import java.time.LocalDate;

@RestController
@RequestMapping("${api.prefix}/boardings")

public class BoardingRecordController {
    @Autowired
    private IBoardingRecordsService boardingRecordsService;

    @PostMapping("/admin")
    public ResponseEntity<ApiResponse> createRecord(@RequestBody @Valid BoardingRecordRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(new ApiResponse<>(HttpStatus.CREATED.value(), "Tạo phiếu gửi thành công", boardingRecordsService.createRecord(request)));

    }

    @GetMapping("/admin/{id}/boarding")
    public ResponseEntity<ApiResponse> getRecordDetail(@PathVariable Long id) {
        return ResponseEntity.ok(new ApiResponse<>(HttpStatus.OK.value(), "Lấy thông tin phiếu gửi chi tiết thành công", boardingRecordsService.getBoardingDetail(id)));
    }

    @PostMapping("/admin/{id}/checkout")
    public ResponseEntity<ApiResponse> checkoutRecord(@PathVariable Long id, @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate actualCheckoutDate) {
        return ResponseEntity.ok(new ApiResponse<>(HttpStatus.OK.value(), "Trả thú cưng thành công", boardingRecordsService.checkout(id, actualCheckoutDate)));
    }

    @GetMapping("/admin/search")
    public ResponseEntity<ApiResponse> searchRecord(
            @RequestParam(required = false) String status,
            @RequestParam(required = false) Long petId,
            @RequestParam(required = false) Long ownerId,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate fromDate,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate toDate

    ) {
        return ResponseEntity.ok(new ApiResponse<>(HttpStatus.OK.value(), "Lấy danh sách phiếu gửi thành công", boardingRecordsService.searchRecords(status, petId, ownerId, fromDate, toDate)));

    }

    //tạm thời id lấy từ path, thêm security sẽ lấy từ authentication
    @GetMapping("/customer/{userId}/boarding")
    public ResponseEntity<ApiResponse> getCustomerBoardingHistory(
            @PathVariable Long userId,
            @RequestParam(required = false) String status
    ) {
        return ResponseEntity.ok(new ApiResponse<>(HttpStatus.OK.value(), "Lấy lịch sử phiếu gửi thành công", boardingRecordsService.getCustomerRecords(userId, status)));
    }
}
