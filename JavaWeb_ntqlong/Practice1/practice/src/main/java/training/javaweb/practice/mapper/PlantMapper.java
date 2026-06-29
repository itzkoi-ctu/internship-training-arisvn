package training.javaweb.practice.mapper;


import org.apache.ibatis.annotations.Mapper;
import training.javaweb.practice.model.Plant;

import java.util.List;

@Mapper
public interface PlantMapper {
    int insert(Plant plant);
    Plant findById(Long id);
    List<Plant> findAllPlants();
}
