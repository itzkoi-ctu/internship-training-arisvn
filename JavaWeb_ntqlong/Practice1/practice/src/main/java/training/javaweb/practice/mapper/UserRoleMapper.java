package training.javaweb.practice.mapper;


import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface UserRoleMapper {

    int insert(Long userId, Long roleId);
}
