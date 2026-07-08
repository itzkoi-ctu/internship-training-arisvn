package training.javaweb.practice.repository;
import training.javaweb.practice.model.User;

public interface UserRepository {

    boolean existsByUsername(String username);

    User findByUsername(String username);

    void save(User user);
}
