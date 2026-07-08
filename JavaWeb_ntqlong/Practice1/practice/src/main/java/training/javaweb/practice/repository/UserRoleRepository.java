package training.javaweb.practice.repository;

public interface UserRoleRepository {
    int save(Long userId, Long roleId);

}
