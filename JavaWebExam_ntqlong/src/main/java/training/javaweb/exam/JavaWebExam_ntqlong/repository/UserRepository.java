package training.javaweb.exam.JavaWebExam_ntqlong.repository;


import training.javaweb.exam.JavaWebExam_ntqlong.model.User;

import java.util.Optional;

public interface UserRepository {
    boolean existsByUsername(String username);

    boolean existsByOwnerId(Long ownerId);

    void insert(User user);

    void deleteByOwnerId(Long ownerId);

    Optional<User> findById(Long id);

    Optional<User> findByUsername(String username);
}
