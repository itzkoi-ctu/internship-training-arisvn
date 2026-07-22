package training.javaweb.exam.service;

import org.springframework.security.core.Authentication;
import training.javaweb.exam.dto.request.CareNoteRequest;
import training.javaweb.exam.dto.response.CareNoteResponse;

import java.util.List;

public interface ICareNoteService {
    CareNoteResponse createNote(CareNoteRequest request);

    List<CareNoteResponse> findByBoardingRecordIdForAdmin(Long recordId);

    List<CareNoteResponse> findByBoardingRecordIdForCustomer(Authentication authentication, Long recordId);
}
