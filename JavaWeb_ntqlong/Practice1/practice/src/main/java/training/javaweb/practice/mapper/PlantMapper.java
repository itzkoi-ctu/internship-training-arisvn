package training.javaweb.practice.mapper;


import org.apache.ibatis.annotations.Mapper;
import training.javaweb.practice.model.Plant;

@Mapper
public interface PlantMapper {
    int insert(Plant plant);
    Plant findById(Long id);
}
