package training.javaweb.exam.JavaWebExam_ntqlong.persistence.mapper;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import training.javaweb.exam.JavaWebExam_ntqlong.model.CareNote;

import java.util.List;

@Mapper
public interface CareNoteMapper {
    void insert(CareNote careNote);

    List<CareNote> findByBoardingRecordId(@Param("recordId") Long boardingRecordId);

}
