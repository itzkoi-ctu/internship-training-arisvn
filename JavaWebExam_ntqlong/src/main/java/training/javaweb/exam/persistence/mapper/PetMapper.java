package training.javaweb.exam.persistence.mapper;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import training.javaweb.exam.dto.response.CustomerPetResponse;
import training.javaweb.exam.model.Pet;

import java.util.List;
import java.util.Optional;

@Mapper
public interface PetMapper {
    List<Pet> findByOwnerId(@Param("ownerId") Long ownerId);

    int countByOwnerId(@Param("ownerId") Long ownerId);

    void insert(@Param("pet") Pet pet);

    List<Pet> findAll(@Param("petName") String petName,
                      @Param("type") String type,
                      @Param("ownerId") Long ownerId,
                      @Param("sortBy") String sortBy,
                      @Param("sortDir") String sortDir,
                      @Param("limit") int limit,
                      @Param("offset") int offset);

    int countAll(@Param("petName") String petName,
                 @Param("type") String type,
                 @Param("ownerId") Long ownerId);

    Optional<Pet> findById(@Param("id") Long id);

    void update(Pet pet);

    void deleteById(@Param("id") Long id);

    List<Pet> findByType(String type);

    List<CustomerPetResponse> findCustomerPetsWithStatus(@Param("ownerId") Long ownerId,
                                                         @Param("petName") String petName,
                                                         @Param("type") String type,
                                                         @Param("limit") int limit,
                                                         @Param("offset") int offset);

    int countCustomerPetsWithStatus(@Param("ownerId") Long ownerId,
                                    @Param("petName") String petName,
                                    @Param("type") String type);

    Boolean existsByOwnerIdAndName(@Param("ownerId") Long ownerId, @Param("name") String name, @Param("type") String type);

    Boolean existsByOwnerIdAndNameExcludingId(@Param("ownerId") Long ownerId,
                                              @Param("name") String name,
                                              @Param("type") String type,
                                              @Param("excludeId") Long excludeId);

    void deleteByOwnerId(Long id);

}
