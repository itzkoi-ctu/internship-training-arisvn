package training.javaweb.exam.JavaWebExam_ntqlong.persistence.repository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import training.javaweb.exam.JavaWebExam_ntqlong.persistence.mapper.BoardingRecordMapper;
import training.javaweb.exam.JavaWebExam_ntqlong.repository.BoardingRecordsRepository;

@Repository
public class BoardingRecordRepositoryImpl implements BoardingRecordsRepository {
    @Autowired
    private BoardingRecordMapper boardingRecordMapper;

    @Override
    public Integer countByPetId(Long id) {
        return boardingRecordMapper.countByPetId(id);
    }
}
