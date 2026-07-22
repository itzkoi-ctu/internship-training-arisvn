package training.javaweb.exam.repository;

import org.apache.ibatis.annotations.Param;
import training.javaweb.exam.model.CareNote;

import java.util.List;

public interface CareNoteRepository {
    void insert(CareNote careNote);

    List<CareNote> findByBoardingRecordId(@Param("recordId") Long recordId);
}
