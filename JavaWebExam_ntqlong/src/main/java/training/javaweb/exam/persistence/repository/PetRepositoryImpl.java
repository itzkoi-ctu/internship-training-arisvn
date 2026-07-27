package training.javaweb.exam.persistence.repository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import training.javaweb.exam.dto.response.CustomerPetResponse;
import training.javaweb.exam.model.Pet;
import training.javaweb.exam.persistence.mapper.PetMapper;
import training.javaweb.exam.repository.PetRepository;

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
    public List<Pet> findAll(String petName, String type, Long ownerId, String sortBy, String sortDir, int limit, int offset) {
        return petMapper.findAll(petName, type, ownerId, sortBy, sortDir, limit, offset);
    }

    @Override
    public int countAll(String petName, String type, Long ownerId) {
        return petMapper.countAll(petName, type, ownerId);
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
    public List<CustomerPetResponse> findCustomerPetWithStatus(Long ownerId, String petName, String type, int limit, int offset) {
        return petMapper.findCustomerPetsWithStatus(ownerId, petName, type, limit, offset);
    }

    @Override
    public int countCustomerPetWithStatus(Long ownerId, String petName, String type) {
        return petMapper.countCustomerPetsWithStatus(ownerId, petName, type);
    }

    @Override
    public void update(Pet pet) {
        petMapper.update(pet);
    }

    @Override
    public Boolean existsByOwnerIdAndName(Long ownerId, String name, String type) {
        return petMapper.existsByOwnerIdAndName(ownerId, name, type);
    }

    @Override
    public Boolean existsByOwnerIdAndNameExcludingId(Long ownerId, String name, String type, Long excludeId) {
        return petMapper.existsByOwnerIdAndNameExcludingId(ownerId, name, type, excludeId);
    }

    @Override
    public void deleteByOwnerId(Long id) {
        petMapper.deleteByOwnerId(id);
    }
}
