package training.javaweb.exam.persistence.repository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import training.javaweb.exam.model.Owner;
import training.javaweb.exam.persistence.mapper.OwnerMapper;
import training.javaweb.exam.repository.OwnerRepository;

import java.util.List;
import java.util.Optional;

@Repository
public class OwnerRepositoryImpl implements OwnerRepository {
    @Autowired
    private OwnerMapper ownerMapper;

    @Override
    public void insert(Owner owner) {
        ownerMapper.insert(owner);
    }

    @Override
    public List<Owner> findAll() {
        return ownerMapper.findAll();
    }

    @Override
    public List<Owner> searchByNameOrPhone(String keyword, String sortBy, String sortDir, int limit, int offset) {
        return ownerMapper.searchByNameOrPhone(keyword, sortBy, sortDir, limit, offset);
    }

    @Override
    public int countByNameOrPhone(String keyword) {
        return ownerMapper.countByNameOrPhone(keyword);
    }

    @Override
    public Optional<Owner> findById(Long id) {
        return ownerMapper.findById(id);
    }

    @Override
    public void update(Owner owner) {
        ownerMapper.update(owner.getId(), owner);
    }

    @Override
    public void delete(Long id) {
        ownerMapper.delete(id);

    }

    @Override
    public boolean existsByPhone(String phone) {
        return ownerMapper.existsByPhone(phone);
    }

    @Override
    public boolean existsByPhoneAndNotId(String phone, Long id) {
        return ownerMapper.existsByPhoneAndNotId(phone, id);
    }
}
