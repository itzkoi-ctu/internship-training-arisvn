package training.javaweb.practice.controller;


import jakarta.validation.Valid;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import training.javaweb.practice.dto.request.PlantCreateRequest;
import training.javaweb.practice.dto.request.PlantUpdateRequest;
import training.javaweb.practice.dto.response.ApiResponse;
import training.javaweb.practice.service.IPlantService;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("${api.prefix}/admin/plants")
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {

    private static final Logger log = LoggerFactory.getLogger(AdminController.class);

    @Autowired
    private IPlantService plantService;

    @GetMapping("/inventory-value")
    public ResponseEntity<ApiResponse> inventoryValue() {

        return ResponseEntity.ok(
                new ApiResponse<>(200,
                        "Success",
                        plantService.getInventoryValue()));
    }

    @PostMapping("")
    public ResponseEntity<ApiResponse> create(
            @Valid @RequestBody PlantCreateRequest request) {

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(new ApiResponse<>(
                        201,
                        "Plant created successfully",
                        plantService.createdPlant(request)));
    }

    @PutMapping("/{name}")
    public ResponseEntity<ApiResponse> update(
            @PathVariable String name,
            @Valid @RequestBody PlantUpdateRequest request) {

        return ResponseEntity.ok(
                new ApiResponse<>(
                        200,
                        "Plant updated successfully",
                        plantService.updatedPlant(name, request)));
    }

    @DeleteMapping("/{name}")
    public ResponseEntity<ApiResponse> delete(
            @PathVariable String name) {

        log.info("Deleting plant {}", name);

        plantService.deleteByName(name);

        return ResponseEntity.ok(
                new ApiResponse<>(200,
                        "Delete successfully"));
    }

    @DeleteMapping("/category/{categoryId}")
    public ResponseEntity<ApiResponse> deleteByCategory(
            @PathVariable Long categoryId) {

        Map<String, Integer> result = new HashMap<>();
        result.put("deletedPlants",
                plantService.deleteByCategory(categoryId));

        return ResponseEntity.ok(
                new ApiResponse<>(
                        200,
                        "Deleted plants successfully",
                        result));
    }

    @PostMapping("/{name}/sell")
    public ResponseEntity<ApiResponse> sell(
            @PathVariable String name,
            @RequestParam Integer quantity) {

        return ResponseEntity.ok(
                new ApiResponse<>(
                        200,
                        "Sell successfully",
                        plantService.sellPlant(name, quantity)));
    }
}