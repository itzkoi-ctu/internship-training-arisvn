package training.javaweb.practice.persistence.mapper;


import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import training.javaweb.practice.model.Category;

@Mapper
public interface CategoryMapper {
    Category findByCode(@Param("code") String code);
    Category findById(@Param("id") Long id);
}
