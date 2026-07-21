package training.javaweb.exam.JavaWebExam_ntqlong.persistence.repository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import training.javaweb.exam.JavaWebExam_ntqlong.model.CareNote;
import training.javaweb.exam.JavaWebExam_ntqlong.persistence.mapper.CareNoteMapper;
import training.javaweb.exam.JavaWebExam_ntqlong.repository.CareNoteRepository;

import java.util.List;

@Repository
public class CareNoteRepositoryImpl implements CareNoteRepository {
    @Autowired
    private CareNoteMapper careNoteMapper;

    @Override
    public void insert(CareNote careNote) {
        careNoteMapper.insert(careNote);
    }

    @Override
    public List<CareNote> findByBoardingRecordId(Long recordId) {
        return careNoteMapper.findByBoardingRecordId(recordId);
    }
}
