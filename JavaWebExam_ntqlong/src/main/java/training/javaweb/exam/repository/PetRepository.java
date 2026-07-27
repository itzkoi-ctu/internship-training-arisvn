package training.javaweb.exam.repository;

import org.springframework.stereotype.Repository;
import training.javaweb.exam.dto.response.CustomerPetResponse;
import training.javaweb.exam.model.Pet;

import java.util.List;
import java.util.Optional;

@Repository
public interface PetRepository {
    List<Pet> findByOwnerId(Long ownerId);

    int countByOwnerId(Long ownerId);

    void insert(Pet pet);

    List<Pet> findAll(String petName, String type, Long ownerId, String sortBy, String sortDir, int limit, int offset);

    int countAll(String petName, String type, Long ownerId);

    Optional<Pet> findById(Long id);

    void deleteById(Long id);

    List<Pet> findByType(String type);

    List<CustomerPetResponse> findCustomerPetWithStatus(Long ownerId, String petName, String type, int limit, int offset);

    int countCustomerPetWithStatus(Long ownerId, String petName, String type);

    void update(Pet pet);

    Boolean existsByOwnerIdAndName(Long ownerId, String name, String type);

    Boolean existsByOwnerIdAndNameExcludingId(Long ownerId, String name, String type, Long excludeId);

    void deleteByOwnerId(Long id);
}
