package training.javaweb.exam.controller;


import jakarta.validation.Valid;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import training.javaweb.exam.dto.request.PetCreateRequest;
import training.javaweb.exam.dto.request.PetUpdateRequest;
import training.javaweb.exam.dto.response.ApiResponse;
import training.javaweb.exam.service.IPetService;

@RestController
@RequestMapping("${api.prefix}/pets")
public class PetController {
    private static final Logger log = LoggerFactory.getLogger(PetController.class);
    @Autowired
    private IPetService petService;


    @PostMapping("/admin")
    public ResponseEntity<ApiResponse> createPet(@RequestBody @Valid PetCreateRequest petRequest) {
        return ResponseEntity.status(HttpStatus.CREATED).body(new ApiResponse(HttpStatus.CREATED.value(), "Thêm thú cưng thành công", petService.createPet(petRequest)));
    }

    @GetMapping("/admin")
    public ResponseEntity<ApiResponse> getAllPets(
            @RequestParam(required = false) String petName,
            @RequestParam(required = false) String type,
            @RequestParam(required = false) Long ownerId,
            @RequestParam(required = false) String sortBy,
            @RequestParam(required = false, defaultValue = "asc") String sortDir,
            @RequestParam(required = false, defaultValue = "1") int page,
            @RequestParam(required = false, defaultValue = "5") int size
    ) {
        return ResponseEntity.ok(new ApiResponse<>(HttpStatus.OK.value(), "Lấy danh sách thú cưng thành công", petService.findAllPets(petName, type, ownerId, sortBy, sortDir, page, size)));
    }

    @GetMapping("/admin/{id}")
    public ResponseEntity<ApiResponse> getPetById(@PathVariable Long id) {
        return ResponseEntity.ok(new ApiResponse(HttpStatus.OK.value(), "Lấy thông tin thú cưng thành công", petService.findById(id)));
    }

    @PutMapping("/admin/{id}/update")
    public ResponseEntity<ApiResponse> updatePet(@PathVariable Long id, @RequestBody @Valid PetUpdateRequest request) {
        return ResponseEntity.ok(new ApiResponse<>(HttpStatus.OK.value(), "Cập nhật thông tin pet thành công", petService.update(id, request)));
    }


    @DeleteMapping("/admin/{id}")
    public ResponseEntity<ApiResponse> deletePet(@PathVariable Long id) {
        log.info("DEL Pet " + id);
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
    public ResponseEntity<ApiResponse> getMyPets(
            Authentication authentication,
            @RequestParam(required = false) String petName,
            @RequestParam(required = false) String type,
            @RequestParam(required = true, defaultValue = "1") int page,
            @RequestParam(required = true, defaultValue = "5") int size
    ) {
        return ResponseEntity.ok(new ApiResponse<>(HttpStatus.OK.value(), "Lấy danh sách thú cưng thành công", petService.findCustomerPetsWithStatus(authentication, petName, type, page, size)));
    }
}
