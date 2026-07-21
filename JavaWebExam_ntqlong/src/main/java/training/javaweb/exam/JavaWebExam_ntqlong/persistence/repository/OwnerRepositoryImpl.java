package training.javaweb.exam.JavaWebExam_ntqlong.persistence.repository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import training.javaweb.exam.JavaWebExam_ntqlong.model.Owner;
import training.javaweb.exam.JavaWebExam_ntqlong.persistence.mapper.OwnerMapper;
import training.javaweb.exam.JavaWebExam_ntqlong.repository.OwnerRepository;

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
    public List<Owner> searchByNameOrPhone(String keyword, int limit, int offset, String sortBy, String sortDir) {
        return ownerMapper.searchByNameOrPhone(keyword, limit, offset, sortBy, sortDir);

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

    @Override
    public int countOwners(String keyword) {
        return ownerMapper.countOwners(keyword);
    }
}
