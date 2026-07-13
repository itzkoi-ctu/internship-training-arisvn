package training.javaweb.exam.JavaWebExam_ntqlong.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import training.javaweb.exam.JavaWebExam_ntqlong.dto.response.BoardingRecordResponse;
import training.javaweb.exam.JavaWebExam_ntqlong.persistence.mapper.BoardingRecordMapper;

@Service
public class BoardingRecordsServiceImpl implements IBoardingRecordsService{
    @Autowired
    private BoardingRecordMapper boardingRecordMapper;
    @Override
    public BoardingRecordResponse createRecord() {

        return null;
    }
}
