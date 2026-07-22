package training.javaweb.exam.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import training.javaweb.exam.dto.request.BoardingRecordRequest;
import training.javaweb.exam.dto.response.*;
import training.javaweb.exam.dto.response.*;
import training.javaweb.exam.enums.RecordStatus;
import training.javaweb.exam.model.BoardingRecord;
import training.javaweb.exam.model.Pet;

import training.javaweb.exam.model.User;
import training.javaweb.exam.repository.BoardingRecordsRepository;
import training.javaweb.exam.repository.PetRepository;
import training.javaweb.exam.repository.UserRepository;
import training.javaweb.exam.security.CustomUserDetail;

import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.ArrayList;
import java.util.List;
import java.util.NoSuchElementException;
import java.util.stream.Collectors;

@Service
public class BoardingRecordsService implements IBoardingRecordsService {
    private static final Logger log = LoggerFactory.getLogger(BoardingRecordsService.class);
    @Autowired
    private BoardingRecordsRepository boardingRecordsRepository;
    @Autowired
    private PetRepository petRepository;
    @Autowired
    private PetService petService;
    @Autowired
    private UserRepository userRepository;
    @Autowired
    private ICareNoteService careNoteService;

    @Override
    @Transactional
    public BoardingRecordResponse createRecord(BoardingRecordRequest request) {
        Pet pet = petRepository.findById(request.getPetId())
                .orElseThrow(() -> new NoSuchElementException("Không tìm thấy thú cưng"));

        if (request.getExpectedCheckOutDate().isBefore(request.getCheckInDate())) {
            throw new IllegalArgumentException("Ngày dự kiến trả không được trước ngày gửi");
        }

        if (boardingRecordsRepository.existsByPetIdAndStatus(request.getPetId(), RecordStatus.BOARDING.name())) {
            throw new IllegalArgumentException("Thú cưng đang được gửi tại trung tâm");
        }

        BoardingRecord boardingRecord = new BoardingRecord();
        boardingRecord.setPetId(pet.getId());
        boardingRecord.setStatus(RecordStatus.BOARDING.name());
        boardingRecord.setCheckInDate(request.getCheckInDate());
        boardingRecord.setExpectedCheckOutDate(request.getExpectedCheckOutDate());
        boardingRecord.setPricePerDay(request.getPricePerDay());
        boardingRecord.setNotes(request.getNotes());
        boardingRecordsRepository.insert(boardingRecord);
        return mapToResponse(boardingRecord);
    }

    @Override
    public BoardingDetailResponse getBoardingDetail(Long id) {
        log.info("+++BD record" + id);

        BoardingRecord boardingRecord = boardingRecordsRepository.findById(id)
                .orElseThrow(() -> new NoSuchElementException("Không tìm thấy phiếu gửi"));

        log.info("+++BD petId" + boardingRecord.getPetId());
        PetDetailResponse petDetail = petService.findById(boardingRecord.getPetId());


        List<CareNoteResponse> careNotes = careNoteService.findByBoardingRecordIdForAdmin(boardingRecord.getId());


        return new BoardingDetailResponse(boardingRecord.getId(), boardingRecord.getCheckInDate(), boardingRecord.getExpectedCheckOutDate(), boardingRecord.getActualCheckOut(), boardingRecord.getPricePerDay(), boardingRecord.getBaseFee(), boardingRecord.getTotalFee(), boardingRecord.getLateFee(), boardingRecord.getStatus(), boardingRecord.getNotes(), petDetail, careNotes);
    }

    @Override
    public BoardingRecordResponse checkout(Long id, LocalDate actualCheckOutDate) {
        BoardingRecord record = boardingRecordsRepository.findById(id)
                .orElseThrow(() -> new NoSuchElementException("Không tìm thấy phiếu gửi"));

        if (record.getStatus().equals(RecordStatus.RETURNED.name())) {
            throw new IllegalStateException("Phiếu gửi đã được thanh toán và thú cưng đã trả");
        }

        if (actualCheckOutDate.isBefore(record.getCheckInDate())) {
            throw new IllegalArgumentException("Ngày trả thực tế không thể trước ngày gửi");

        }

        long daysExpected = ChronoUnit.DAYS.between(record.getCheckInDate(), record.getExpectedCheckOutDate());

        if (daysExpected <= 0) daysExpected = 1;

        long baseFee = daysExpected * record.getPricePerDay();

        long lateFee = 0;

        long lateDays = ChronoUnit.DAYS.between(record.getExpectedCheckOutDate(), actualCheckOutDate);

        if (lateDays > 0) {
            lateFee = (long) (lateDays * record.getPricePerDay() * 0.2);
        }

        record.setActualCheckOut(actualCheckOutDate);
        record.setBaseFee(baseFee);
        record.setLateFee(lateFee);
        record.setTotalFee(baseFee + lateFee);
        record.setStatus(RecordStatus.RETURNED.name());
        boardingRecordsRepository.update(record);
        return mapToResponse(record);
    }

    @Override
    public PageResponse<BoardingRecordResponse> searchRecords(String status, String keyword, LocalDate fromDate, LocalDate toDate, int page, int size) {

        int offset = (page - 1) * size;
        int totalElements = boardingRecordsRepository.countBoardingRecords(status, keyword, fromDate, toDate);
        List<BoardingRecordResponse> items = new ArrayList<>();
        if (totalElements > 0) {
            items = boardingRecordsRepository.searchBoardingRecords(status, keyword, fromDate, toDate, size, offset)
                    .stream()
                    .map(this::mapToResponse)
                    .collect(Collectors.toList());
        }
        int totalPages = (int) Math.ceil((double) totalElements / size);
        return new PageResponse<>(items, page, totalPages, totalElements, size);
    }

    @Override
    public List<CustomerBoardingRecordResponse> getCustomerRecords(Authentication authentication, String status) {
        CustomUserDetail userDetail = (CustomUserDetail) authentication.getPrincipal();
        Long userId = null;
        if (userDetail != null) {
            userId = userDetail.getId();
        }
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new NoSuchElementException("Không tìm thấy user"));
        if (user.getOwnerId() == null) {
            throw new IllegalStateException("Tài khoản hiện tại không gắn với chủ nuôi nào");
        }
        return boardingRecordsRepository.findByOwnerIdAndStatus(user.getOwnerId(), status)
                .stream()
                .map(
                        this::mapToActiveRecordResponse)
                .collect(Collectors.toList());
    }

    private BoardingRecordResponse mapToResponse(BoardingRecord boardingRecord) {

        BoardingRecordResponse boardingRecordResponse = new BoardingRecordResponse();
        boardingRecordResponse.setPetName(boardingRecord.getPetName());
        boardingRecordResponse.setId(boardingRecord.getId());
        boardingRecordResponse.setPetId(boardingRecord.getPetId());
        boardingRecordResponse.setStatus(boardingRecord.getStatus());
        boardingRecordResponse.setCheckInDate(boardingRecord.getCheckInDate());
        boardingRecordResponse.setExpectedCheckOutDate(boardingRecord.getExpectedCheckOutDate());
        boardingRecordResponse.setTotalFee(boardingRecord.getTotalFee());
        boardingRecordResponse.setLateFee(boardingRecord.getLateFee());
        boardingRecordResponse.setBaseFee(boardingRecord.getBaseFee());
        boardingRecordResponse.setCreatedAt(boardingRecord.getCreatedAt());
        boardingRecordResponse.setOwnerName(boardingRecord.getOwnerName());
        boardingRecordResponse.setNotes(boardingRecord.getNotes());
        boardingRecordResponse.setActualCheckOut(boardingRecord.getActualCheckOut());
        boardingRecordResponse.setPricePerDay(boardingRecord.getPricePerDay());
        return boardingRecordResponse;
    }

    private CustomerBoardingRecordResponse mapToActiveRecordResponse(BoardingRecord record) {
        CustomerBoardingRecordResponse response = new CustomerBoardingRecordResponse();
        response.setId(record.getId());
        response.setPetId(record.getPetId());
        response.setPetName(record.getPetName());
        response.setStatus(record.getStatus());
        response.setCheckInDate(record.getCheckInDate());
        response.setExpectedCheckOutDate(record.getExpectedCheckOutDate());
        response.setTotalFee(record.getTotalFee());
        response.setLateFee(record.getLateFee());
        response.setBaseFee(record.getBaseFee());
        response.setCreatedAt(record.getCreatedAt());
        response.setOwnerName(record.getOwnerName());
        response.setNotes(record.getNotes());
        response.setActualCheckOut(record.getActualCheckOut());
        response.setPricePerDay(record.getPricePerDay());

        if (record.getCheckInDate() != null && record.getExpectedCheckOutDate() != null) {
            LocalDate today = LocalDate.now();
            LocalDate checkIn = record.getCheckInDate();
            LocalDate expectedOut = record.getExpectedCheckOutDate();

            long daysBoardedSoFar = ChronoUnit.DAYS.between(checkIn, today);
            if (daysBoardedSoFar <= 0) {
                daysBoardedSoFar = 1;
            }

            long remainingDays = ChronoUnit.DAYS.between(today, expectedOut);
            remainingDays = Math.max(0, remainingDays);

            long price = record.getPricePerDay() != null ? record.getPricePerDay() : 0;
            long baseFeeTemp = daysBoardedSoFar * price;
            long lateFeeTemp = 0;

            long expectedDays = ChronoUnit.DAYS.between(checkIn, expectedOut);
            if (expectedDays <= 0) {
                expectedDays = 1;
            }

            if (daysBoardedSoFar > expectedDays) {
                long lateDays = daysBoardedSoFar - expectedDays;
                lateFeeTemp = (long) (lateDays * price * 0.2);
            }

            long estimatedTotal = baseFeeTemp + lateFeeTemp;

            response.setDaysBoardedSoFar(daysBoardedSoFar);
            response.setRemainingDays(remainingDays);
            response.setEstimatedTotalCost(estimatedTotal);
        }

        return response;
    }
}
