package training.javaweb.practice.persistence.mapper;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import training.javaweb.practice.model.Role;

@Mapper
public interface RoleMapper {
    Role findByName(@Param("name") String name);
}
