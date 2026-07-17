package training.javaweb.exam.JavaWebExam_ntqlong.persistence.repository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import training.javaweb.exam.JavaWebExam_ntqlong.model.User;
import training.javaweb.exam.JavaWebExam_ntqlong.persistence.mapper.UserMapper;
import training.javaweb.exam.JavaWebExam_ntqlong.repository.UserRepository;

import java.util.Optional;

@Repository
public class UserRepositoryImpl implements UserRepository {
    @Autowired
    private UserMapper userMapper;


    @Override
    public boolean existsByUsername(String username) {
        return userMapper.existsByUsername(username);
    }

    @Override
    public boolean existsByOwnerId(Long ownerId) {
        return userMapper.existsByOwnerId(ownerId);
    }

    @Override
    public void insert(User user) {
        userMapper.insert(user);
    }

    @Override
    public void deleteByOwnerId(Long ownerId) {
        userMapper.deleteByOwnerId(ownerId);
    }

    @Override
    public Optional<User> findById(Long id) {
        return userMapper.findById(id);
    }

    @Override
    public Optional<User> findByUsername(String username) {
        return userMapper.findByUsername(username);
    }
}
