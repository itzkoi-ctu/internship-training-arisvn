package training.javaweb.practice.persistence.repository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import training.javaweb.practice.model.Role;
import training.javaweb.practice.persistence.mapper.RoleMapper;
import training.javaweb.practice.repository.RoleRepository;

@Repository
public class RoleRepositoryImpl implements RoleRepository {
    @Autowired
    private RoleMapper roleMapper;
    @Override
    public Role findByName(String name) {
        return roleMapper.findByName(name);
    }
}
