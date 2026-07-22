package training.javaweb.exam.persistence.mapper;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import training.javaweb.exam.model.CareNote;

import java.util.List;

@Mapper
public interface CareNoteMapper {
    void insert(CareNote careNote);

    List<CareNote> findByBoardingRecordId(@Param("recordId") Long boardingRecordId);

}
