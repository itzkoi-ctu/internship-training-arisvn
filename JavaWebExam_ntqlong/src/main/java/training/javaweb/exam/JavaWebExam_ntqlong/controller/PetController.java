package training.javaweb.exam.JavaWebExam_ntqlong.controller;


import jakarta.validation.Valid;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import training.javaweb.exam.JavaWebExam_ntqlong.dto.request.PetRequest;
import training.javaweb.exam.JavaWebExam_ntqlong.dto.response.ApiResponse;
import training.javaweb.exam.JavaWebExam_ntqlong.security.CustomUserDetail;
import training.javaweb.exam.JavaWebExam_ntqlong.service.IPetService;

@RestController
@RequestMapping("${api.prefix}/pets")
public class PetController {
    private static final Logger log = LoggerFactory.getLogger(PetController.class);
    @Autowired
    private IPetService petService;


    @PostMapping("/admin")
    public ResponseEntity<ApiResponse> createPet(@RequestBody @Valid PetRequest petRequest) {
        return ResponseEntity.status(HttpStatus.CREATED).body(new ApiResponse(HttpStatus.CREATED.value(), "Thêm thú cưng thành công", petService.createPet(petRequest)));
    }

    @GetMapping("/admin")
    public ResponseEntity<ApiResponse> getAllPets(
            @RequestParam(required = false) String name,
            @RequestParam(required = false) String type,
//            @RequestParam(required = false) int ownerId,
            @RequestParam(required = false) String sortBy,
            @RequestParam(required = false) String sortDir,
            @RequestParam(required = false) int page,
            @RequestParam(required = false) int size


    ) {
        return ResponseEntity.ok(new ApiResponse<>(HttpStatus.OK.value(), "Lấy danh sách thú cưng thành công", petService.findAllPets(name, type, page, size)));
    }

    @GetMapping("/admin/{id}")
    public ResponseEntity<ApiResponse> getPetById(@PathVariable Long id) {
        return ResponseEntity.ok(new ApiResponse(HttpStatus.OK.value(), "Lấy thông tin thú cưng thành công", petService.findById(id)));
    }

    @PutMapping("/admin/{id}/update")
    public ResponseEntity<ApiResponse> updatePet(@PathVariable Long id, @RequestBody @Valid PetRequest request) {
        return ResponseEntity.ok(new ApiResponse<>(HttpStatus.OK.value(), "Cập nhật thông tin pet thành công", petService.update(id, request)));
    }


    @DeleteMapping("/admin/{id}")
    public ResponseEntity<ApiResponse> deletePet(@PathVariable Long id) {
        petService.deleteById(id);
        return ResponseEntity.ok(new ApiResponse<>(HttpStatus.OK.value(), "Xóa thú cưng thàng công"));
    }

    @GetMapping("/admin/filter")
    public ResponseEntity<ApiResponse> getByType(@RequestParam String type) {
        return ResponseEntity.ok(new ApiResponse(HttpStatus.OK.value(), "Lấy thú cưng thành công", petService.filterByType(type)));
    }

    @GetMapping("/admin/{ownerId}/owner")
    public ResponseEntity<ApiResponse> getByOwner(@PathVariable Long ownerId) {
        return ResponseEntity.ok(new ApiResponse(HttpStatus.OK.value(), "Lấy danh sách thú cưng thành công", petService.findByOwnerId(ownerId)));
    }


    @GetMapping("/customer/my-pets")
    public ResponseEntity<ApiResponse> getMyPets(Authentication authentication) {
        return ResponseEntity.ok(new ApiResponse<>(HttpStatus.OK.value(), "Lấy danh sách thú cưng thành công", petService.findCustomerPetsWithStatus(authentication)));
    }
}
