package training.javaweb.exam.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import training.javaweb.exam.dto.request.BoardingRecordRequest;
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
    private static final double LATE_FEE_RATE = 0.2;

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
                .orElseThrow(() -> new NoSuchElementException("Khong tim thay thu cung"));

        if (request.getExpectedCheckOutDate().isBefore(request.getCheckInDate())) {
            throw new IllegalArgumentException("Ngay du kien tra khong duoc truoc ngay gui");
        }

        if (boardingRecordsRepository.existsByPetIdAndStatus(request.getPetId(), RecordStatus.BOARDING.name())) {
            throw new IllegalArgumentException("Thu cung dang duoc gui tai trung tam");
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
        log.info("Load boarding detail {}", id);

        BoardingRecord boardingRecord = boardingRecordsRepository.findById(id)
                .orElseThrow(() -> new NoSuchElementException("Khong tim thay phieu gui"));


        List<CareNoteResponse> careNotes = careNoteService.findByBoardingRecordIdForAdmin(boardingRecord.getId());

        PetDetailResponse petDetail = null;
        if (boardingRecord.getPetName() != null) {
            petDetail = new PetDetailResponse();
            petDetail.setId(boardingRecord.getPetId());
            petDetail.setName(boardingRecord.getPetName());
            petDetail.setType(boardingRecord.getPetType());

            OwnerResponse ownerDetail = new OwnerResponse();
            ownerDetail.setName(boardingRecord.getOwnerName());
            petDetail.setOwner(ownerDetail);
        }

        return new BoardingDetailResponse(
                boardingRecord.getId(),
                boardingRecord.getCheckInDate(),
                boardingRecord.getExpectedCheckOutDate(),
                boardingRecord.getActualCheckOut(),
                boardingRecord.getPricePerDay(),
                boardingRecord.getBaseFee(),
                boardingRecord.getTotalFee(),
                boardingRecord.getLateFee(),
                boardingRecord.getDiscountFee(),
                boardingRecord.getStatus(),
                boardingRecord.getNotes(),
                boardingRecord.getPetName(),
                careNotes,
                petDetail,
                boardingRecord.getIsPetDeleted(),
                boardingRecord.getIsOwnerDeleted()
        );
    }

    @Override
    public CheckoutPreviewResponse previewCheckout(Long id, LocalDate actualCheckOutDate) {
        BoardingRecord record = boardingRecordsRepository.findById(id)
                .orElseThrow(() -> new NoSuchElementException("Khong tim thay phieu gui"));
        validateCheckoutDate(record, actualCheckOutDate);

        FeeBreakdown feeBreakdown = calculateFeeBreakdown(
                record.getCheckInDate(),
                record.getExpectedCheckOutDate(),
                actualCheckOutDate,
                record.getPricePerDay()
        );

        return buildCheckoutPreviewResponse(record, actualCheckOutDate, feeBreakdown);
    }

    @Override
    @Transactional
    public BoardingRecordResponse checkout(Long id, LocalDate actualCheckOutDate) {
        BoardingRecord record = boardingRecordsRepository.findById(id)
                .orElseThrow(() -> new NoSuchElementException("Khong tim thay phieu gui"));
        validateCheckoutDate(record, actualCheckOutDate);

        FeeBreakdown feeBreakdown = calculateFeeBreakdown(
                record.getCheckInDate(),
                record.getExpectedCheckOutDate(),
                actualCheckOutDate,
                record.getPricePerDay()
        );

        record.setActualCheckOut(actualCheckOutDate);
        record.setBaseFee(feeBreakdown.getBaseFee());
        record.setLateFee(feeBreakdown.getLateFee());
        record.setDiscountFee(feeBreakdown.getDiscountFee());
        record.setTotalFee(feeBreakdown.getTotalFee());
        record.setStatus(RecordStatus.RETURNED.name());
        boardingRecordsRepository.update(record);
        return mapToResponse(record);
    }

    @Override
    public PageResponse<BoardingRecordResponse> searchRecords(String status, String keyword, String type, Long ownerId, LocalDate fromDate, LocalDate toDate, int page, int size) {
        int offset = (page - 1) * size;
        int totalElements = boardingRecordsRepository.countBoardingRecords(status, keyword, type, ownerId, fromDate, toDate);
        List<BoardingRecordResponse> items = new ArrayList<>();

        if (totalElements > 0) {
            items = boardingRecordsRepository.searchBoardingRecords(status, keyword, type, ownerId, fromDate, toDate, size, offset)
                    .stream()
                    .map(this::mapToResponse)
                    .collect(Collectors.toList());
        }

        int totalPages = (int) Math.ceil((double) totalElements / size);
        return new PageResponse<>(items, page, totalPages, totalElements, size);
    }

    @Override
    public PageResponse<CustomerBoardingRecordResponse> getCustomerRecords(Authentication authentication, String status, String keyword, Integer page, Integer size) {

        CustomUserDetail userDetail = (CustomUserDetail) authentication.getPrincipal();
        Long userId = userDetail != null ? userDetail.getId() : null;

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new NoSuchElementException("Khong tim thay user"));

        if (user.getOwnerId() == null) {
            throw new IllegalStateException("Tai khoan hien tai khong gan voi chu nuoi nao");
        }

        int offset = (page - 1) * size;

        int totalElements = boardingRecordsRepository.countBoardingRecords(status, keyword, null, user.getOwnerId(), null, null);
        List<CustomerBoardingRecordResponse> items = new ArrayList<>();
        if (totalElements > 0) {
            items = boardingRecordsRepository.searchBoardingRecords(status, keyword, null, user.getOwnerId(), null, null, size, offset)
                    .stream()
                    .map(this::mapToActiveRecordResponse)
                    .collect(Collectors.toList());
        }
        int totalPages = (int) Math.ceil((double) totalElements / size);

        return new PageResponse<>(items, page, totalPages, totalElements, size);
    }


    private void validateCheckoutDate(BoardingRecord record, LocalDate actualCheckOutDate) {
        if (RecordStatus.RETURNED.name().equals(record.getStatus())) {
            throw new IllegalStateException("Phieu da duoc thanh toan va thu cung da tra");
        }

        if (actualCheckOutDate.isBefore(record.getCheckInDate())) {
            throw new IllegalArgumentException("Ngay tra thuc te khong the truoc ngay gui");
        }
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
        boardingRecordResponse.setDiscountFee(boardingRecord.getDiscountFee());
        boardingRecordResponse.setBaseFee(boardingRecord.getBaseFee());
        boardingRecordResponse.setCreatedAt(boardingRecord.getCreatedAt());
        boardingRecordResponse.setOwnerName(boardingRecord.getOwnerName());
        boardingRecordResponse.setNotes(boardingRecord.getNotes());
        boardingRecordResponse.setActualCheckOut(boardingRecord.getActualCheckOut());
        boardingRecordResponse.setPricePerDay(boardingRecord.getPricePerDay());
        boardingRecordResponse.setIsPetDeleted(boardingRecord.getIsPetDeleted());
        boardingRecordResponse.setIsOwnerDeleted(boardingRecord.getIsOwnerDeleted());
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
        response.setDiscountFee(record.getDiscountFee());
        response.setBaseFee(record.getBaseFee());
        response.setCreatedAt(record.getCreatedAt());
        response.setOwnerName(record.getOwnerName());
        response.setNotes(record.getNotes());
        response.setActualCheckOut(record.getActualCheckOut());
        response.setPricePerDay(record.getPricePerDay());
        response.setIsPetDeleted(record.getIsPetDeleted());
        response.setIsOwnerDeleted(record.getIsOwnerDeleted());

        if (record.getCheckInDate() != null && record.getExpectedCheckOutDate() != null && record.getStatus().equals(RecordStatus.BOARDING.name())) {
            LocalDate today = LocalDate.now();
            long daysBoardedSoFar = getChargeableDays(record.getCheckInDate(), today);
            long remainingDays = Math.max(0, ChronoUnit.DAYS.between(today, record.getExpectedCheckOutDate()));

            FeeBreakdown estimatedFees = calculateFeeBreakdown(
                    record.getCheckInDate(),
                    record.getExpectedCheckOutDate(),
                    today,
                    record.getPricePerDay()
            );

            response.setDaysBoardedSoFar(daysBoardedSoFar);
            response.setRemainingDays(remainingDays);
            response.setEstimatedTotalCost(estimatedFees.getTotalFee());
            response.setBaseFee(estimatedFees.getBaseFee());
            response.setLateFee(estimatedFees.getLateFee());
            response.setDiscountFee(estimatedFees.getDiscountFee());
        }

        return response;
    }

    private CheckoutPreviewResponse buildCheckoutPreviewResponse(BoardingRecord record, LocalDate actualCheckOutDate, FeeBreakdown feeBreakdown) {
        long expectedDays = getChargeableDays(record.getCheckInDate(), record.getExpectedCheckOutDate());
        long actualDays = getChargeableDays(record.getCheckInDate(), actualCheckOutDate);
        boolean isLate = actualCheckOutDate.isAfter(record.getExpectedCheckOutDate());
        long lateDays = Math.max(0, ChronoUnit.DAYS.between(record.getExpectedCheckOutDate(), actualCheckOutDate));

        CheckoutPreviewResponse response = new CheckoutPreviewResponse();
        response.setBoardingRecordId(record.getId());
        response.setCheckInDate(record.getCheckInDate());
        response.setExpectedCheckOutDate(record.getExpectedCheckOutDate());
        response.setActualCheckOutDate(actualCheckOutDate);
        response.setBoardingDays(isLate ? actualDays : expectedDays);
        response.setLateDays(lateDays);
        response.setLate(isLate);
        response.setPricePerDay(record.getPricePerDay());
        response.setBaseFee(feeBreakdown.getBaseFee());
        response.setLateFee(feeBreakdown.getLateFee());
        response.setDiscountFee(feeBreakdown.getDiscountFee());
        response.setTotalFee(feeBreakdown.getTotalFee());
        return response;
    }

    private FeeBreakdown calculateFeeBreakdown(LocalDate checkInDate, LocalDate expectedCheckOutDate, LocalDate actualCheckOutDate, Long pricePerDay) {
        long safePricePerDay = pricePerDay != null ? pricePerDay : 0L;

        long expectedDays = getChargeableDays(checkInDate, expectedCheckOutDate);
        long actualDays = getChargeableDays(checkInDate, actualCheckOutDate);
        boolean returnedLate = actualCheckOutDate.isAfter(expectedCheckOutDate);

        long baseFee = returnedLate ? actualDays * safePricePerDay : expectedDays * safePricePerDay;
        long lateDays = Math.max(0, ChronoUnit.DAYS.between(expectedCheckOutDate, actualCheckOutDate));
        long lateFee = lateDays > 0 ? (long) (lateDays * safePricePerDay * LATE_FEE_RATE) : 0L;
        long subTotal = baseFee + lateFee;
        long discountFee = calculateDiscountFee(subTotal, expectedDays, returnedLate);
        long totalFee = Math.max(0, subTotal - discountFee);

        return new FeeBreakdown(baseFee, lateFee, discountFee, totalFee);
    }

    private long calculateDiscountFee(long subTotal, long expectedDays, boolean returnedLate) {
        if (returnedLate) {
            return 0L;
        }

        if (expectedDays >= 14) {
            return Math.round(subTotal * 0.10d);
        }

        if (expectedDays >= 7) {
            return Math.round(subTotal * 0.05d);
        }

        return 0L;
    }

    private long getChargeableDays(LocalDate fromDate, LocalDate toDate) {
        long days = ChronoUnit.DAYS.between(fromDate, toDate);
        if (days <= 0) {
            return 1;
        }
        return days;
    }

    private static final class FeeBreakdown {
        private final long baseFee;
        private final long lateFee;
        private final long discountFee;
        private final long totalFee;

        private FeeBreakdown(long baseFee, long lateFee, long discountFee, long totalFee) {
            this.baseFee = baseFee;
            this.lateFee = lateFee;
            this.discountFee = discountFee;
            this.totalFee = totalFee;
        }

        private long getBaseFee() {
            return baseFee;
        }

        private long getLateFee() {
            return lateFee;
        }

        private long getDiscountFee() {
            return discountFee;
        }

        private long getTotalFee() {
            return totalFee;
        }
    }
}
