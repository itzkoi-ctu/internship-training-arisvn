package training.javaweb.exam.JavaWebExam_ntqlong.persistence.repository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import training.javaweb.exam.JavaWebExam_ntqlong.model.BoardingRecord;
import training.javaweb.exam.JavaWebExam_ntqlong.persistence.mapper.BoardingRecordMapper;
import training.javaweb.exam.JavaWebExam_ntqlong.repository.BoardingRecordsRepository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public class BoardingRecordRepositoryImpl implements BoardingRecordsRepository {
    @Autowired
    private BoardingRecordMapper boardingRecordMapper;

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
        return boardingRecordMapper.existsByPetIdAndStatus(petId,status);
    }

    @Override
    public List<BoardingRecord> findByOwnerIdAndStatus(Long ownerId, String status) {
        return boardingRecordMapper.findByOwnerIdAndStatus(ownerId, status);
    }

    @Override
    public int countBoardingRecords(String status, String keyword, LocalDate fromDate, LocalDate toDate) {
        return boardingRecordMapper.countBoardingRecords( status,  keyword,  fromDate,  toDate);
    }

    @Override
    public List<BoardingRecord> searchBoardingRecords(String status, String keyword, LocalDate fromDate, LocalDate toDate, int  limit, int offset) {
        return boardingRecordMapper.searchBoardingRecords(status, keyword, fromDate, toDate, limit, offset);
    }
}
