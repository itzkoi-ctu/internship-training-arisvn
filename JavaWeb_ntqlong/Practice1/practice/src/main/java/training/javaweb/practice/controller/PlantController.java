package training.javaweb.practice.controller;


import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import training.javaweb.practice.dto.request.PlantCreateRequest;
import training.javaweb.practice.dto.response.ApiResponse;
import training.javaweb.practice.service.IPlantService;

@RestController
@RequestMapping("${api.prefix}/plants")
@RequiredArgsConstructor
public class PlantController {
    private final IPlantService plantService;


    @PostMapping("")
    public ResponseEntity<ApiResponse> createPlant(@Valid @RequestBody PlantCreateRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED.value()).body(new ApiResponse<>(HttpStatus.CREATED.value(), "Plant created successfully", plantService.createdPlant(request)));

    }
    @GetMapping("")
    public ResponseEntity<ApiResponse> findALlPlants(){
        return  ResponseEntity.ok().body(new ApiResponse(HttpStatus.OK.value(), "Get plants successfully",plantService.findAllPlants()));
    }
}
