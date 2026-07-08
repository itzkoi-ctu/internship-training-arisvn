package training.javaweb.practice.repository;

import org.apache.ibatis.annotations.Param;
import training.javaweb.practice.model.Role;

public interface RoleRepository {
    Role findByName(String name);

}
