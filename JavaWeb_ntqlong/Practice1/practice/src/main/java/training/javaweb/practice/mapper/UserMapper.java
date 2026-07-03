package training.javaweb.practice.mapper;

import org.apache.ibatis.annotations.Mapper;
import training.javaweb.practice.dto.response.UserResponse;
import training.javaweb.practice.model.User;

@Mapper
public interface UserMapper {

    boolean existsByUsername(String username);
    int insert(User user);
    User findByUsername(String username);


}
