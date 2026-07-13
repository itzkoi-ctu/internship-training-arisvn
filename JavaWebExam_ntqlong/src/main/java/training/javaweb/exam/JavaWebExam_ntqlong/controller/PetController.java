package training.javaweb.exam.JavaWebExam_ntqlong.controller;


import jakarta.validation.Valid;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import training.javaweb.exam.JavaWebExam_ntqlong.dto.request.PetRequest;
import training.javaweb.exam.JavaWebExam_ntqlong.dto.response.ApiResponse;
import training.javaweb.exam.JavaWebExam_ntqlong.dto.response.PetResponse;
import training.javaweb.exam.JavaWebExam_ntqlong.service.IPetService;

@RestController
@RequestMapping("/admin/pets")
public class PetController {
    private static final Logger log = LoggerFactory.getLogger(PetController.class);
    @Autowired
    private IPetService petService;



    @PostMapping("")
    public ResponseEntity<ApiResponse> createPet(@RequestBody @Valid  PetRequest petRequest) {
       return ResponseEntity.status(HttpStatus.CREATED).body(new ApiResponse(HttpStatus.CREATED.value(), "Thêm thú cưng thành công", petService.createPet(petRequest)));
    }
    @GetMapping("")
    public ResponseEntity<ApiResponse> getAllPets(){
        return ResponseEntity.ok(new ApiResponse<>(HttpStatus.OK.value(), "Lấy danh sách thú cưng thành công", petService.findAllPets()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse> getPetById(@PathVariable Long id){
        log.info("===SV="+ id);
        return ResponseEntity.ok(new ApiResponse(HttpStatus.OK.value(), "Lấy thông tin thú cưng thành công", petService.findById(id)));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse> updatePet(@PathVariable Long id, @RequestBody PetRequest request){
        return ResponseEntity.ok(new ApiResponse<>(HttpStatus.OK.value(), "Cập nhật thông tin pet thành công" ,petService.update(id, request)));
    }


    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse> deletePet(@PathVariable Long id){
        petService.deleteById(id);
        return ResponseEntity.ok(new ApiResponse<>(HttpStatus.OK.value(), "Xóa thú cưng thàng công"));
    }

    @GetMapping("/filter")
    public ResponseEntity<ApiResponse> getByType(@RequestParam String type){
        return ResponseEntity.ok(new ApiResponse(HttpStatus.OK.value(),  "Lấy thú cưng thành công", petService.filterByType(type)));
    }

    @GetMapping("/{id}/owner")
    public ResponseEntity<ApiResponse> getByOwner(@PathVariable Long id){
        return ResponseEntity.ok(new ApiResponse(HttpStatus.OK.value(), "Lấy danh sách thú cưng thành công", petService.findByOwnerId(id)));
    }

    @GetMapping("/{id}/my-pets")
    public ResponseEntity<ApiResponse> getMyPets(@PathVariable Long id){
        return ResponseEntity.ok(new ApiResponse<>(HttpStatus.OK.value(), "Lấy danh sách thú cưng thành công", petService.findCustomerPetsWithStatus(id)));
    }
}
