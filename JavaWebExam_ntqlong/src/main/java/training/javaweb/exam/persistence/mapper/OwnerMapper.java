package training.javaweb.exam.persistence.mapper;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import training.javaweb.exam.model.Owner;

import java.util.List;
import java.util.Optional;

@Mapper
public interface OwnerMapper {
    void insert(Owner owner);

    List<Owner> findAll();

    List<Owner> searchByNameOrPhone(@Param("keyword") String keyword,
                                    @Param("sortBy") String sortBy,
                                    @Param("sortDir") String sortDir,
                                    @Param("limit") int limit,
                                    @Param("offset") int offset);

    int countByNameOrPhone(@Param("keyword") String keyword);

    Optional<Owner> findById(Long id);

    void update(@Param("ownerId") Long ownerId, @Param("owner") Owner owner);

    void delete(Long id);

    boolean existsByPhone(@Param("phone") String phone);

    boolean existsByPhoneAndNotId(@Param("phone") String phone, @Param("id") Long id);
}

