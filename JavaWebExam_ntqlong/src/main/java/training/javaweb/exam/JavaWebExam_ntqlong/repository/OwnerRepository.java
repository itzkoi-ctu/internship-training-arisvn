package training.javaweb.exam.JavaWebExam_ntqlong.repository;

import org.apache.ibatis.annotations.Param;
import training.javaweb.exam.JavaWebExam_ntqlong.dto.request.OwnerRequest;
import training.javaweb.exam.JavaWebExam_ntqlong.model.Owner;

import java.util.List;
import java.util.Optional;

public interface OwnerRepository {
    void insert(Owner owner);

    List<Owner> findAll();

    List<Owner> searchByNameOrPhone(String keyword);

    Optional<Owner> findById(Long id);

    void update(Owner owner);

    void delete(Long id);

    boolean existsByPhone(String phone);

    boolean existsByPhoneAndNotId(String phone, Long id);
}
