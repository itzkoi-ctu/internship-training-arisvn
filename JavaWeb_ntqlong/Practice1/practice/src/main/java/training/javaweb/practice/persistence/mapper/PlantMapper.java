package training.javaweb.practice.persistence.mapper;


import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import training.javaweb.practice.dto.response.CategoryStatResponse;
import training.javaweb.practice.dto.response.PlantResponse;
import training.javaweb.practice.model.Plant;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Mapper
public interface PlantMapper {
    int insert(Plant plant);

    Plant findById(@Param("id") Long id);

    Plant findByName(@Param("name") String name);

    List<Plant> findAllPlants();

    int update(@Param("req") Plant request);


    int deleteByName(@Param("name") String name);

    List<Plant> searchPlants(@Param("keyword") String keyword, @Param("categoryCode") String categoryCode);

    List<Plant> sortPlants(@Param("sortColumn") String sortColumn, @Param("sortDirection") String sortDirection);


    Plant findMostExpensivePlant();

    BigDecimal calcTotalInventoryValue();

    List<Plant> findByCategoryId(@Param("categoryId") Long categoryId);

    int deleteByIds(@Param("ids") List<Long> ids);

    int countTotalPlants();

    List<CategoryStatResponse> countPlantsByCategory();

    PlantResponse findNewestPlant();

    int deleteById(@Param("id") Long id);

    List<Plant> getFilteredPlants(
            @Param("keyword") String keyword,
            @Param("categoryCode") String categoryCode,
            @Param("minPrice") BigDecimal minPrice,
            @Param("maxPrice") BigDecimal maxPrice,
            @Param("fromDate") LocalDate fromDate,
            @Param("toDate") LocalDate toDate,
            @Param("sortBy") String sortBy,
            @Param("order") String order,
            @Param("limit") int limit,
            @Param("offset") int offset
    );

    long countFilteredPlants(
            @Param("keyword") String keyword,
            @Param("categoryCode") String categoryCode,
            @Param("minPrice") BigDecimal minPrice,
            @Param("maxPrice") BigDecimal maxPrice,
            @Param("fromDate") LocalDate fromDate,
            @Param("toDate") LocalDate toDate
    );
}
