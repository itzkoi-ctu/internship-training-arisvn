package training.javaweb.practice.controller;


import jakarta.validation.Valid;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import training.javaweb.practice.dto.request.PlantCreateRequest;
import training.javaweb.practice.dto.request.PlantUpdateRequest;
import training.javaweb.practice.dto.response.ApiResponse;
import training.javaweb.practice.dto.response.PageResponse;
import training.javaweb.practice.dto.response.PlantResponse;
import training.javaweb.practice.service.IPlantService;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("${api.prefix}/plants")
public class PlantController {
    private static final Logger log = LoggerFactory.getLogger(PlantController.class);
    @Autowired
    private IPlantService plantService;


    @PostMapping("")
    public ResponseEntity<ApiResponse> createPlant(@Valid @RequestBody PlantCreateRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED.value()).body(new ApiResponse<>(HttpStatus.CREATED.value(), "Plant created successfully", plantService.createdPlant(request)));

    }


    @GetMapping("")
    public ResponseEntity<ApiResponse> getALlPlants() {
        return ResponseEntity.ok().body(new ApiResponse<>(HttpStatus.OK.value(), "Plant created successfully", plantService.findAllPlants()));

    }



    @GetMapping("/filtered")
    public ResponseEntity<ApiResponse> getFilteredPlants(
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) String categoryCode,
            @RequestParam(required = false) BigDecimal minPrice,
            @RequestParam(required = false) BigDecimal maxPrice,
            @RequestParam(required = false) LocalDate fromDate,
            @RequestParam(required = false) LocalDate toDate,
            @RequestParam(required = false, defaultValue = "name") String sortBy,
            @RequestParam(required = false, defaultValue = "asc") String order,

            @RequestParam(required = false, defaultValue = "1") int page,
            @RequestParam(required = false, defaultValue = "5") int limit) {
        PageResponse<PlantResponse> response= plantService.findFilteredPlants(keyword, categoryCode, minPrice, maxPrice, fromDate, toDate, sortBy, order, page, limit);
        return ResponseEntity.ok().body(new ApiResponse(HttpStatus.OK.value(), "Get plants successfully", response));
    }




    @GetMapping("/{name}")
    public ResponseEntity<ApiResponse> findByName(@PathVariable String name) {
        return ResponseEntity.ok(new ApiResponse(200, " ", plantService.findByName(name)));
    }

    @PutMapping("/{name}")
    public ResponseEntity<ApiResponse> updatePlant(@PathVariable String name, @Valid @RequestBody PlantUpdateRequest request) {
        return ResponseEntity.ok().body(new ApiResponse(HttpStatus.OK.value(), "Plant updated successfully", plantService.updatedPlant(name, request)));
    }

    @DeleteMapping("/{name}")
    public ResponseEntity<ApiResponse> deletePlant(@PathVariable String name) {
        log.info("Deleting plant {}", name);
        plantService.deleteByName(name);
        return ResponseEntity.ok().body(new ApiResponse(HttpStatus.OK.value(), "Delete successfully"));
    }


    @GetMapping("/search")
    public ResponseEntity<ApiResponse> searchAndFilterPlant(
            @RequestParam(required = false) String keyword,
            @RequestParam(value = "categoryCode", required = false)
            String categoryCode
    ) {
        List<PlantResponse> responses = plantService.searchPlant(keyword, categoryCode);
        return ResponseEntity.ok().body(new ApiResponse(HttpStatus.OK.value(), "Plant search and filter", responses));
    }

    @GetMapping("/sort")
    public ResponseEntity<ApiResponse> sortPlants(
            @RequestParam(defaultValue = "name") String by,
            @RequestParam(defaultValue = "asc") String order) {
        List<PlantResponse> responses = plantService.sortPlants(by, order);

        return ResponseEntity.ok().body(new ApiResponse(HttpStatus.OK.value(), "Plants list after sort", responses));
    }

    @GetMapping("/most-expensive")
    public ResponseEntity<ApiResponse> getMostExpensivePlant() {
        PlantResponse response = plantService.getMostExpensivePlant();

        return ResponseEntity.ok().body(new ApiResponse(HttpStatus.OK.value(), "Get most expensive plant successfully", response));
    }

    @GetMapping("/inventory-value")
    public ResponseEntity<ApiResponse> getInventoryValue() {
        BigDecimal response = plantService.getInventoryValue();

        return ResponseEntity.ok().body(new ApiResponse(HttpStatus.OK.value(), "Get inventory value successfully", response));
    }

    @DeleteMapping("/category/{categoryId}")
    public ResponseEntity<ApiResponse> deleteByCategory(@PathVariable Long categoryId) {
        Map<String, Integer> deletedPlants = new HashMap<>();
        deletedPlants.put("deletedPlants", plantService.deleteByCategory(categoryId));
        return ResponseEntity.ok().body(new ApiResponse(HttpStatus.OK.value(), "Deleted plants successfully", deletedPlants));
    }

    @GetMapping("/stats")
    public ResponseEntity<ApiResponse> getStats() {
        return ResponseEntity.ok().body(new ApiResponse<>(HttpStatus.OK.value(), "Get plants stats successfully", plantService.getPlantStat()));
    }

    @PostMapping("/{name}/sell")
    public ResponseEntity<ApiResponse> sellPlants(
            @PathVariable String name,
            @RequestParam Integer quantity
    ) {
        return ResponseEntity.ok().body(new ApiResponse<>(HttpStatus.OK.value(), "Sell plants successfully", plantService.sellPlant(name, quantity)));
    }

}
