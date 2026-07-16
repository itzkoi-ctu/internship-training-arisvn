package training.javaweb.exam.JavaWebExam_ntqlong.service;

import org.springframework.security.core.Authentication;
import training.javaweb.exam.JavaWebExam_ntqlong.dto.request.BoardingRecordRequest;
import training.javaweb.exam.JavaWebExam_ntqlong.dto.response.BoardingDetailResponse;
import training.javaweb.exam.JavaWebExam_ntqlong.dto.response.BoardingRecordResponse;
import training.javaweb.exam.JavaWebExam_ntqlong.dto.response.PageResponse;

import java.time.LocalDate;
import java.util.List;

public interface IBoardingRecordsService {
     BoardingRecordResponse createRecord(BoardingRecordRequest request);

     BoardingDetailResponse getBoardingDetail(Long id);
     BoardingRecordResponse checkout(Long id, LocalDate actualCheckOutDate);

     PageResponse<BoardingRecordResponse> searchRecords(String status, String keyword, LocalDate fromDate, LocalDate toDate, int page, int size);

     List<BoardingRecordResponse> getCustomerRecords(Authentication authentication, String status);
}
