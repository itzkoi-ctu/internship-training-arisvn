package training.javaweb.exam.JavaWebExam_ntqlong.persistence.mapper;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import training.javaweb.exam.JavaWebExam_ntqlong.dto.response.CustomerPetResponse;
import training.javaweb.exam.JavaWebExam_ntqlong.model.Pet;

import java.util.List;
import java.util.Optional;

@Mapper
public interface PetMapper {
    List<Pet> findByOwnerId(@Param("ownerId") Long ownerId);

    int countByOwnerId(@Param("ownerId") Long ownerId);

    void insert(@Param("pet") Pet pet);

    List<Pet> findAll(@Param("name") String name, @Param("type") String type, @Param("limit") int limit, @Param("offset") int offset);

    Optional<Pet> findById(@Param("id") Long id);

    void update(Pet pet);

    void deleteById(@Param("id") Long id);

    List<Pet> findByType(String type);

    List<CustomerPetResponse> findCustomerPetsWithStatus(Long ownerId);

    int countPets(@Param("name") String name, @Param("type") String type);
}
