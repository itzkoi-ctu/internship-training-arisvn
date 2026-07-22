package training.javaweb.exam.persistence.repository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import training.javaweb.exam.model.CareNote;
import training.javaweb.exam.persistence.mapper.CareNoteMapper;
import training.javaweb.exam.repository.CareNoteRepository;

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
