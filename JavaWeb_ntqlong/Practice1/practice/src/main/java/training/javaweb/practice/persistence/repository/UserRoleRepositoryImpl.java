package training.javaweb.practice.persistence.repository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import training.javaweb.practice.persistence.mapper.UserRoleMapper;
import training.javaweb.practice.repository.UserRoleRepository;

@Repository
public class UserRoleRepositoryImpl implements UserRoleRepository {

    @Autowired
    private UserRoleMapper userRoleMapper;
    @Override
    public int save(Long userId, Long roleId) {
        return userRoleMapper.insert(userId, roleId);
    }
}
