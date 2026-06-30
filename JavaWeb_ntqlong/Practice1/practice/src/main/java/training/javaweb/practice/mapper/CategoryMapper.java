package training.javaweb.practice.mapper;


import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface CategoryMapper {
    boolean existsById(Long id);
}
