package training.javaweb.exam.JavaWebExam_ntqlong.persistence.repository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import training.javaweb.exam.JavaWebExam_ntqlong.dto.response.CustomerPetResponse;
import training.javaweb.exam.JavaWebExam_ntqlong.model.Pet;
import training.javaweb.exam.JavaWebExam_ntqlong.persistence.mapper.PetMapper;
import training.javaweb.exam.JavaWebExam_ntqlong.repository.PetRepository;

import java.util.List;
import java.util.Optional;

@Repository
public class PetRepositoryImpl implements PetRepository {
    @Autowired
    private PetMapper petMapper;

    @Override
    public List<Pet> findByOwnerId(Long ownerId) {
        return petMapper.findByOwnerId(ownerId);
    }

    @Override
    public int countByOwnerId(Long ownerId) {
        return petMapper.countByOwnerId(ownerId);
    }

    @Override
    public void insert(Pet pet) {
        petMapper.insert(pet);
    }

    @Override
    public List<Pet> findAll(String name, String type, int limit, int offset) {
        return petMapper.findAll(name, type, limit, offset);
    }

    @Override
    public Optional<Pet> findById(Long id) {
        return petMapper.findById(id);
    }

    @Override
    public void deleteById(Long id) {
        petMapper.deleteById(id);
    }

    @Override
    public List<Pet> findByType(String type) {
        return petMapper.findByType(type);
    }

    @Override
    public List<CustomerPetResponse> findCustomerPetWithStatus(Long ownerId) {
        return petMapper.findCustomerPetsWithStatus(ownerId);
    }

    @Override
    public void update(Pet pet) {
        petMapper.update(pet);
    }

    @Override
    public int countPets(String name, String type) {
        return petMapper.countPets(name, type);
    }


}
