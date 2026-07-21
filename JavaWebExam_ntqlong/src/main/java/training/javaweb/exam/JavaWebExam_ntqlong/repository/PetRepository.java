package training.javaweb.exam.JavaWebExam_ntqlong.repository;

import org.springframework.stereotype.Repository;
import training.javaweb.exam.JavaWebExam_ntqlong.dto.response.CustomerPetResponse;
import training.javaweb.exam.JavaWebExam_ntqlong.dto.response.PetResponse;
import training.javaweb.exam.JavaWebExam_ntqlong.model.Pet;

import javax.swing.text.html.Option;
import java.util.List;
import java.util.Optional;

@Repository
public interface PetRepository {
    List<Pet> findByOwnerId(Long ownerId);

    int countByOwnerId(Long ownerId);

    void insert(Pet pet);

    List<Pet> findAll(String name, String type, int page, int size);

    Optional<Pet> findById(Long id);

    void deleteById(Long id);

    List<Pet> findByType(String type);

    List<CustomerPetResponse> findCustomerPetWithStatus(Long ownerId);

    void update(Pet pet);

    int countPets(String name, String type);
}
