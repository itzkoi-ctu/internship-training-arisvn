package training.javaweb.exam.service;

import org.springframework.security.core.Authentication;
import training.javaweb.exam.dto.request.BoardingRecordRequest;
import training.javaweb.exam.dto.response.CheckoutPreviewResponse;
import training.javaweb.exam.dto.response.CustomerBoardingRecordResponse;
import training.javaweb.exam.dto.response.BoardingDetailResponse;
import training.javaweb.exam.dto.response.BoardingRecordResponse;
import training.javaweb.exam.dto.response.PageResponse;

import java.time.LocalDate;
import java.util.List;

public interface IBoardingRecordsService {
    BoardingRecordResponse createRecord(BoardingRecordRequest request);

    BoardingDetailResponse getBoardingDetail(Long id);

    CheckoutPreviewResponse previewCheckout(Long id, LocalDate actualCheckOutDate);

    BoardingRecordResponse checkout(Long id, LocalDate actualCheckOutDate);

    PageResponse<BoardingRecordResponse> searchRecords(String status, String keyword, String type, Long ownerId, LocalDate fromDate, LocalDate toDate, int page, int size);

    PageResponse<CustomerBoardingRecordResponse> getCustomerRecords(Authentication authentication, String status, String keyword, Integer page, Integer size);
}
