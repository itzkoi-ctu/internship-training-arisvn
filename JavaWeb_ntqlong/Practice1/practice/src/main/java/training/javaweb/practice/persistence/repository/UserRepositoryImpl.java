package training.javaweb.practice.persistence.repository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import training.javaweb.practice.model.User;
import training.javaweb.practice.persistence.mapper.UserMapper;
import training.javaweb.practice.repository.UserRepository;

@Repository

public class UserRepositoryImpl implements UserRepository {

    @Autowired
    private UserMapper mapper;

    @Override
    public boolean existsByUsername(String username) {
        return mapper.existsByUsername(username);
    }

    @Override
    public User findByUsername(String username) {
        return mapper.findByUsername(username);
    }

    @Override
    public void save(User user) {
        mapper.insert(user);
    }
}
