package training.javaweb.exam.JavaWebExam_ntqlong.controller;

import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import training.javaweb.exam.JavaWebExam_ntqlong.dto.request.OwnerRequest;
import training.javaweb.exam.JavaWebExam_ntqlong.dto.request.UserCreateRequest;
import training.javaweb.exam.JavaWebExam_ntqlong.dto.response.ApiResponse;
import training.javaweb.exam.JavaWebExam_ntqlong.service.IOwnerService;

@RestController
@RequestMapping("${api.prefix}/admin/owners")
public class OwnerController {
    @Autowired
    private IOwnerService ownerService;

    @PostMapping
    public ResponseEntity<ApiResponse> createOwner(@RequestBody @Valid OwnerRequest ownerRequest) {
        return ResponseEntity.status(HttpStatus.CREATED).body(new ApiResponse<>(HttpStatus.CREATED.value(), "Thêm owner thành công", ownerService.createOwner(ownerRequest)));
    }

    @GetMapping
    public ResponseEntity<ApiResponse> getAlOwners() {
        return ResponseEntity.ok(new ApiResponse(HttpStatus.OK.value(), "Lấy danh sách owners thành công", ownerService.getAllOwners()));

    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse> getOwnerById(@PathVariable Long id) {
        return ResponseEntity.ok(new ApiResponse(HttpStatus.OK.value(), "Lấy thông tin owner thành công", ownerService.getOwnerById(id)));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse> updateOwner(@PathVariable Long id, @RequestBody @Valid OwnerRequest ownerRequest) {
        return  ResponseEntity.ok(new ApiResponse<>(HttpStatus.OK.value(), "Cập nhật thông tin owner thành công",  ownerService.updateOwner(id, ownerRequest)));
    }

    @GetMapping("/search")
    public ResponseEntity<ApiResponse> searchOwner(@RequestParam String keyword) {
        return ResponseEntity.ok(new ApiResponse<>(HttpStatus.OK.value(), "Lấy thông tin owner thành công", ownerService.searchOwners(keyword)));
    }

    @PostMapping("/{id}/account")
    public ResponseEntity<ApiResponse> createCustomerAccount(@PathVariable Long id, @RequestBody @Valid UserCreateRequest request){
        ownerService.createCustomerAccount(id, request);
        return ResponseEntity.ok(new ApiResponse<>(HttpStatus.OK.value(), "Tài khoản đã được tạo thành công cho chủ nuôi"));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse> deleteOwner(@PathVariable Long id){
        ownerService.deleteOwner(id);
        return ResponseEntity.ok(new ApiResponse<>(HttpStatus.OK.value(), "Xóa owner thành công"));
    }







}
