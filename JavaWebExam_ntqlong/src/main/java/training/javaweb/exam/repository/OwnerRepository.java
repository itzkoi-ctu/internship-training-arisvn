package training.javaweb.exam.repository;

import training.javaweb.exam.model.Owner;

import java.util.List;
import java.util.Optional;

public interface OwnerRepository {
    void insert(Owner owner);

    List<Owner> findAll();

    List<Owner> searchByNameOrPhone(String keyword, String sortBy, String sortDir, int limit, int offset);

    int countByNameOrPhone(String keyword);

    Optional<Owner> findById(Long id);

    void update(Owner owner);

    void delete(Long id);

    boolean existsByPhone(String phone);

    boolean existsByPhoneAndNotId(String phone, Long id);
}
