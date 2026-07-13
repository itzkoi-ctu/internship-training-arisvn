package training.javaweb.practice.repository;

import org.apache.ibatis.annotations.Param;
import training.javaweb.practice.dto.response.CategoryStatResponse;
import training.javaweb.practice.dto.response.PlantResponse;
import training.javaweb.practice.model.Plant;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

public interface PlantRepository  {

    void save(Plant plant);

    Plant findById(Long id);

    Plant findByName(String name);

    List<Plant> findAll(int limit, int offset);

    void update(Plant plant);

    void deleteById(Long id);

    int deleteByName(String name);

    Plant findMostExpensive();

    BigDecimal calcTotalInventoryValue();

    List<Plant> findByCategoryId(Long categoryId);

    int deleteByIds(List<Long> ids);

    int countTotalPlants();

    List<CategoryStatResponse> countPlantsByCategory();

    PlantResponse findNewestPlant();

    List<Plant> getFilteredPlants(String keyword,
                                  String categoryCode,
                                  BigDecimal minPrice,
                                  BigDecimal maxPrice,
                                  LocalDate fromDate,
                                  LocalDate toDate,
                                  String sortBy,
                                  String order,
                                  int limit,
                                  int offset);

    long countFilteredPlants(String keyword,
                             String categoryCode,
                             BigDecimal minPrice,
                             BigDecimal maxPrice,
                             LocalDate fromDate,
                             LocalDate toDate);

    int deductStock(Long plantId, Integer quantity);
}
