package training.javaweb.practice.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import training.javaweb.practice.dto.response.ApiResponse;
import training.javaweb.practice.service.IPlantService;

import java.math.BigDecimal;
import java.time.LocalDate;

@RestController
@RequestMapping("${api.prefix}/plants")
public class PlantController {

    @Autowired
    private IPlantService plantService;
    @GetMapping("")
    public ResponseEntity<ApiResponse> getAllPlants() {
        return ResponseEntity.ok(
                new ApiResponse<>(200,
                        "Get plants successfully",
                        plantService.findAllPlants()));
    }

    @GetMapping("/{name}")
    public ResponseEntity<ApiResponse> findByName(@PathVariable String name) {
        return ResponseEntity.ok(
                new ApiResponse<>(200,
                        "Get plant successfully",
                        plantService.findByName(name)));
    }

    @GetMapping("/filtered")
    public ResponseEntity<ApiResponse> getFilteredPlants(
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) String categoryCode,
            @RequestParam(required = false) BigDecimal minPrice,
            @RequestParam(required = false) BigDecimal maxPrice,
            @RequestParam(required = false) LocalDate fromDate,
            @RequestParam(required = false) LocalDate toDate,
            @RequestParam(defaultValue = "name") String sortBy,
            @RequestParam(defaultValue = "asc") String order,
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "5") int limit) {

        return ResponseEntity.ok(
                new ApiResponse<>(200,
                        "Get plants successfully",
                        plantService.findFilteredPlants(
                                keyword,
                                categoryCode,
                                minPrice,
                                maxPrice,
                                fromDate,
                                toDate,
                                sortBy,
                                order,
                                page,
                                limit)));
    }

    @GetMapping("/search")
    public ResponseEntity<ApiResponse> search(
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) String categoryCode) {

        return ResponseEntity.ok(
                new ApiResponse<>(200,
                        "Search successfully",
                        plantService.searchPlant(keyword, categoryCode)));
    }

    @GetMapping("/sort")
    public ResponseEntity<ApiResponse> sort(
            @RequestParam(defaultValue = "name") String by,
            @RequestParam(defaultValue = "asc") String order) {

        return ResponseEntity.ok(
                new ApiResponse<>(200,
                        "Sort successfully",
                        plantService.sortPlants(by, order)));
    }

    @GetMapping("/most-expensive")
    public ResponseEntity<ApiResponse> mostExpensive() {

        return ResponseEntity.ok(
                new ApiResponse<>(200,
                        "Success",
                        plantService.getMostExpensivePlant()));
    }



    @GetMapping("/stats")
    public ResponseEntity<ApiResponse> stats() {

        return ResponseEntity.ok(
                new ApiResponse<>(200,
                        "Success",
                        plantService.getPlantStat()));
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