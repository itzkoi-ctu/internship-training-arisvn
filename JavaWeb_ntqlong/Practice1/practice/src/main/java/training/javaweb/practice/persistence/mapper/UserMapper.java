package training.javaweb.practice.persistence.mapper;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import training.javaweb.practice.model.User;

@Mapper
public interface UserMapper {

    boolean existsByUsername(@Param("username") String username);

    int insert(User user);

    User findByUsername(@Param("username") String username);


}
