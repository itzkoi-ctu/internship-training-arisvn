package training.javaweb.exam.JavaWebExam_ntqlong.service;

import com.sun.jdi.LongValue;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import training.javaweb.exam.JavaWebExam_ntqlong.dto.request.CareNoteRequest;
import training.javaweb.exam.JavaWebExam_ntqlong.dto.response.CareNoteResponse;
import training.javaweb.exam.JavaWebExam_ntqlong.model.BoardingRecord;
import training.javaweb.exam.JavaWebExam_ntqlong.model.CareNote;
import training.javaweb.exam.JavaWebExam_ntqlong.model.Pet;
import training.javaweb.exam.JavaWebExam_ntqlong.model.User;
import training.javaweb.exam.JavaWebExam_ntqlong.repository.BoardingRecordsRepository;
import training.javaweb.exam.JavaWebExam_ntqlong.repository.CareNoteRepository;
import training.javaweb.exam.JavaWebExam_ntqlong.repository.PetRepository;
import training.javaweb.exam.JavaWebExam_ntqlong.repository.UserRepository;
import training.javaweb.exam.JavaWebExam_ntqlong.security.CustomUserDetail;

import java.util.List;
import java.util.NoSuchElementException;
import java.util.stream.Collectors;


@Service
public class CareNoteService implements ICareNoteService {
    private static final Logger log = LoggerFactory.getLogger(CareNoteService.class);
    @Autowired
    private CareNoteRepository careNoteRepository;
    @Autowired
    private BoardingRecordsRepository boardingRecordsRepository;
    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PetRepository petRepository;

    @Override
    @Transactional
    public CareNoteResponse createNote(CareNoteRequest request) {
        BoardingRecord record = boardingRecordsRepository.findById(request.getBoardingRecordId())
                .orElseThrow(() -> new NoSuchElementException("Không tìm thấy phiếu gửi"));
        CareNote careNote = new CareNote();
        careNote.setBoardingRecordId(request.getBoardingRecordId());
        careNote.setNote(request.getNote());
        careNoteRepository.insert(careNote);

        return mapToResponse(careNote);

    }

    @Override
    public List<CareNoteResponse> findByBoardingRecordIdForAdmin(Long recordId) {
        BoardingRecord record = boardingRecordsRepository.findById(recordId)
                .orElseThrow(() -> new NoSuchElementException("Không tìm thấy phiếu gửi"));


        return careNoteRepository.findByBoardingRecordId(recordId)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public List<CareNoteResponse> findByBoardingRecordIdForCustomer(Authentication authentication, Long recordId) {
        CustomUserDetail customUserDetail = (CustomUserDetail) authentication.getPrincipal();
        Long userId = null;
        if (customUserDetail != null) {
            userId = customUserDetail.getId();
        }


        User user = userRepository.findById(userId)
                .orElseThrow(() -> new NoSuchElementException("Không tìm thấy user hiện tại"));


        BoardingRecord record = boardingRecordsRepository.findById(recordId)
                .orElseThrow(() -> new NoSuchElementException("Không tìm thấy phiếu gửi"));

        Pet pet = petRepository.findById(record.getPetId())
                .orElseThrow((() -> new NoSuchElementException("Không tìm thấy thú cưng tương ứng với phiếu gửi")));

        if (!pet.getOwnerId().equals(user.getOwnerId())) {
            throw new IllegalStateException("Bạn không có quyền xem ghi chú của phiếu gửi này");
        }

        return careNoteRepository.findByBoardingRecordId(recordId)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    private CareNoteResponse mapToResponse(CareNote careNote) {
        CareNoteResponse careNoteResponse = new CareNoteResponse();
        careNoteResponse.setId(careNote.getId());
        careNoteResponse.setNote(careNote.getNote());
        careNoteResponse.setBoardingRecordId(careNote.getBoardingRecordId());
        careNoteResponse.setCreatedAt(careNote.getCreatedAt());
        return careNoteResponse;
    }
}
