package training.javaweb.practice.mapper;

import org.apache.ibatis.annotations.Mapper;
import training.javaweb.practice.model.Role;

@Mapper
public interface RoleMapper {
    Role findByName(String name);
}
