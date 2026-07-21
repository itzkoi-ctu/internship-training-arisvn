package training.javaweb.exam.JavaWebExam_ntqlong.persistence.mapper;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import training.javaweb.exam.JavaWebExam_ntqlong.model.BoardingRecord;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Mapper
public interface BoardingRecordMapper {
    int countByPetId(@Param("petId") Long petId);

    void insert(BoardingRecord record);

    Optional<BoardingRecord> findById(Long id);

    void update(BoardingRecord record);

    boolean existsByPetIdAndStatus(@Param("petId") Long petId, @Param("status") String status);

    List<BoardingRecord> findByOwnerIdAndStatus(@Param("ownerId") Long ownerId, @Param("status") String status);

    int countBoardingRecords(@Param("status") String status,
                             @Param("keyword") String keyword,

                             @Param("fromDate") LocalDate fromDate,
                             @Param("toDate") LocalDate toDate);

    List<BoardingRecord> searchBoardingRecords(
            @Param("status") String status,
            @Param("keyword") String keyword,

            @Param("fromDate") LocalDate fromDate,
            @Param("toDate") LocalDate toDate,
            @Param("limit") int limit,
            @Param("offset") int offset
    );
}
