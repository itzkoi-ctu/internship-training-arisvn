package training.javaweb.exam.JavaWebExam_ntqlong.persistence.mapper;


import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import training.javaweb.exam.JavaWebExam_ntqlong.model.User;

import java.util.Optional;

@Mapper
public interface UserMapper {
    boolean existsByUsername(@Param("username") String username);

    void insert(@Param("user") User user);

    void deleteByOwnerId(@Param("ownerId") Long ownerId);

    boolean existsByOwnerId(@Param("ownerId") Long ownerId);

    Optional<User> findById(Long id);

    Optional<User> findByUsername(String username);
}
