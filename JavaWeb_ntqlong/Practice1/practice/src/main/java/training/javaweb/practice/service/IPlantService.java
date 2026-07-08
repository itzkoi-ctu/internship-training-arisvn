package training.javaweb.practice.service;

import org.springframework.stereotype.Service;
import training.javaweb.practice.dto.request.PlantCreateRequest;
import training.javaweb.practice.dto.request.PlantUpdateRequest;
import training.javaweb.practice.dto.response.PageResponse;
import training.javaweb.practice.dto.response.PlantResponse;
import training.javaweb.practice.dto.response.PlantStatResponse;
import training.javaweb.practice.model.Plant;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Service
public interface IPlantService {
    PlantResponse createdPlant(PlantCreateRequest request);

    List<PlantResponse> findAllPlants();

    PlantResponse findById(Long id);

    PlantResponse findByName(String name);

    PlantResponse updatedPlant(String name, PlantUpdateRequest request);

    void deleteByName(String name);

//    List<PlantResponse> searchPlant(String keyword, String categoryCode);
//
//    List<PlantResponse> sortPlants(String by, String order);

    PlantResponse getMostExpensivePlant();

    BigDecimal getInventoryValue();


    int deleteByCategory(Long categoryId);

    PlantStatResponse getPlantStat();

    PlantResponse sellPlant(String name, Integer sellQuantity);


    PageResponse<PlantResponse> findFilteredPlants(String keyword, String categoryCode,
                                                   BigDecimal minPrice, BigDecimal maxPrice,
                                                   LocalDate fromDate, LocalDate toDate,
                                                   String sortBy, String order,
                                                   int page, int limit);
}
