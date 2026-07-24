package training.javaweb.exam.persistence.repository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import training.javaweb.exam.model.BoardingRecord;
import training.javaweb.exam.persistence.mapper.BoardingRecordMapper;
import training.javaweb.exam.persistence.mapper.PetMapper;
import training.javaweb.exam.repository.BoardingRecordsRepository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public class BoardingRecordRepositoryImpl implements BoardingRecordsRepository {
    @Autowired
    private BoardingRecordMapper boardingRecordMapper;
    @Autowired
    private PetMapper petMapper;

    @Override
    public Integer countByPetId(Long id) {
        return boardingRecordMapper.countByPetId(id);
    }

    @Override
    public void insert(BoardingRecord record) {
        boardingRecordMapper.insert(record);
    }

    @Override
    public Optional<BoardingRecord> findById(Long id) {
        return boardingRecordMapper.findById(id);
    }

    @Override
    public void update(BoardingRecord record) {
        boardingRecordMapper.update(record);
    }

    @Override
    public boolean existsByPetIdAndStatus(Long petId, String status) {
        return boardingRecordMapper.existsByPetIdAndStatus(petId, status);
    }

    @Override
    public List<BoardingRecord> findByOwnerIdAndStatus(Long ownerId, String status, int limit, int offset) {
        return boardingRecordMapper.findByOwnerIdAndStatus(ownerId, status, limit, offset);
    }

    @Override
    public int countBoardingRecords(String status, String keyword, String type, Long ownerId, LocalDate fromDate, LocalDate toDate) {
        return boardingRecordMapper.countBoardingRecords(status, keyword, type, ownerId, fromDate, toDate);
    }

    @Override
    public List<BoardingRecord> searchBoardingRecords(String status, String keyword, String type, Long ownerId, LocalDate fromDate, LocalDate toDate, int limit, int offset) {
        return boardingRecordMapper.searchBoardingRecords(status, keyword, type, ownerId, fromDate, toDate, limit, offset);
    }


}
