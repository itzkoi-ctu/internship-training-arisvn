package training.javaweb.exam.JavaWebExam_ntqlong.repository;

import org.apache.ibatis.annotations.Param;
import training.javaweb.exam.JavaWebExam_ntqlong.model.CareNote;

import java.util.List;

public interface CareNoteRepository {
    void insert(CareNote careNote);

    List<CareNote> findByBoardingRecordId(@Param("recordId") Long recordId);
}
