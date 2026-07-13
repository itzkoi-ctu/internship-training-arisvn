package training.javaweb.exam.JavaWebExam_ntqlong.repository;


import org.springframework.stereotype.Repository;

public interface BoardingRecordsRepository {
    Integer countByPetId(Long id);
}
