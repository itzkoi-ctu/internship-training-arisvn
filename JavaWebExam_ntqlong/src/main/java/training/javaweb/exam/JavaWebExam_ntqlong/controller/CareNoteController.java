package training.javaweb.exam.JavaWebExam_ntqlong.controller;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;
import training.javaweb.exam.JavaWebExam_ntqlong.dto.request.CareNoteRequest;
import training.javaweb.exam.JavaWebExam_ntqlong.dto.response.ApiResponse;
import training.javaweb.exam.JavaWebExam_ntqlong.service.ICareNoteService;

@RestController
@RequestMapping("${api.prefix}/notes")
public class CareNoteController {
    @Autowired
    private ICareNoteService careNoteService;

    @PostMapping("/admin")
    public ResponseEntity<ApiResponse> createCareNote(@RequestBody @Valid CareNoteRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(new ApiResponse<>(HttpStatus.CREATED.value(), "Thêm ghi chú thành công", careNoteService.createNote(request)));
    }

    @GetMapping("/admin/{recordId}/note")
    public ResponseEntity<ApiResponse> getCareNote(@PathVariable("recordId") Long recordId) {
        return ResponseEntity.ok(new ApiResponse<>(HttpStatus.OK.value(), "Lấy ghi chú phiếu gửi thành công", careNoteService.findByBoardingRecordIdForAdmin(recordId)));
    }


    @GetMapping("/customer/{recordId}/note")
    public ResponseEntity<ApiResponse> getCareNoteForCustomer(Authentication authentication, @PathVariable Long recordId) {
        return ResponseEntity.ok(new ApiResponse<>(HttpStatus.OK.value(), "Lấy ghi chú phiếu gửi thành công", careNoteService.findByBoardingRecordIdForCustomer(authentication, recordId)));
    }
}
