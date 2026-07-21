package training.javaweb.exam.JavaWebExam_ntqlong.repository;


import training.javaweb.exam.JavaWebExam_ntqlong.model.BoardingRecord;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface BoardingRecordsRepository {
    Integer countByPetId(Long id);

    void insert(BoardingRecord record);

    Optional<BoardingRecord> findById(Long id);

    void update(BoardingRecord record);

    boolean existsByPetIdAndStatus(Long petId, String status);

    List<BoardingRecord> findByOwnerIdAndStatus(Long ownerId, String status);

    int countBoardingRecords(String status, String keyword, LocalDate fromDate, LocalDate toDate);

    List<BoardingRecord> searchBoardingRecords(
            String status,
            String keyword,
            LocalDate fromDate,
            LocalDate toDate,
            int limit,
            int offset
    );
}
