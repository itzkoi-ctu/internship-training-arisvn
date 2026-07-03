package training.javaweb.practice.mapper;


import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import training.javaweb.practice.dto.request.PlantUpdateRequest;
import training.javaweb.practice.dto.response.CategoryStatResponse;
import training.javaweb.practice.dto.response.PlantResponse;
import training.javaweb.practice.model.Plant;

import java.math.BigDecimal;
import java.util.List;

@Mapper
public interface PlantMapper {
    int insert(Plant plant);

    Plant findById(Long id);

    Plant findByName(String name);

    List<Plant> findAllPlants();

    int update(@Param("name") String name, @Param("req") PlantUpdateRequest request);


    int deleteByName(String name);

    List<Plant> searchPlants(@Param("keyword") String keyword, @Param("categoryCode") String categoryCode);

    List<Plant> sortPlants(@Param("sortColumn") String sortColumn, @Param("sortDirection") String sortDirection);


    Plant findMostExpensivePlant();

    BigDecimal calcTotalInventoryValue();

    List<Plant> findByCategoryId(Long categoryId);

    int deleteByIds(List<Long> id);

    int countTotalPlants();

    List<CategoryStatResponse> countPlantsByCategory();

    PlantResponse findNewestPlant();

    int deleteById(Long id);
}
