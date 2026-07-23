package training.javaweb.exam.dto.response;

import java.time.LocalDate;
import java.util.List;

public class BoardingDetailResponse {
    private Long id;
    private LocalDate checkInDate;
    private LocalDate expectedCheckOutDate;
    private LocalDate actualCheckOut;
    private Long pricePerDay;
    private Long baseFee;
    private Long totalFee;
    private Long lateFee;
    private Long discountFee;
    private String status;
    private String notes;
    PetDetailResponse pet;
    List<CareNoteResponse> careNotes;

    public BoardingDetailResponse(Long id, LocalDate checkInDate, LocalDate expectedCheckOutDate, LocalDate actualCheckOut, Long pricePerDay, Long baseFee, Long totalFee, Long lateFee, Long discountFee, String status, String notes, PetDetailResponse pet, List<CareNoteResponse> careNotes) {
        this.id = id;
        this.checkInDate = checkInDate;
        this.expectedCheckOutDate = expectedCheckOutDate;
        this.actualCheckOut = actualCheckOut;
        this.pricePerDay = pricePerDay;
        this.baseFee = baseFee;
        this.totalFee = totalFee;
        this.lateFee = lateFee;
        this.discountFee = discountFee;
        this.status = status;
        this.notes = notes;
        this.pet = pet;
        this.careNotes = careNotes;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public LocalDate getCheckInDate() {
        return checkInDate;
    }

    public void setCheckInDate(LocalDate checkInDate) {
        this.checkInDate = checkInDate;
    }

    public LocalDate getExpectedCheckOutDate() {
        return expectedCheckOutDate;
    }

    public void setExpectedCheckOutDate(LocalDate expectedCheckOutDate) {
        this.expectedCheckOutDate = expectedCheckOutDate;
    }

    public LocalDate getActualCheckOut() {
        return actualCheckOut;
    }

    public void setActualCheckOut(LocalDate actualCheckOut) {
        this.actualCheckOut = actualCheckOut;
    }

    public Long getPricePerDay() {
        return pricePerDay;
    }

    public void setPricePerDay(Long pricePerDay) {
        this.pricePerDay = pricePerDay;
    }

    public LocalDate getActualCheckOutDate() {
        return actualCheckOut;
    }

    public void setActualCheckOutDate(LocalDate actualCheckOutDate) {
        this.actualCheckOut = actualCheckOutDate;
    }

    public Long getBaseFee() {
        return baseFee;
    }

    public void setBaseFee(Long baseFee) {
        this.baseFee = baseFee;
    }

    public Long getTotalFee() {
        return totalFee;
    }

    public void setTotalFee(Long totalFee) {
        this.totalFee = totalFee;
    }

    public Long getLateFee() {
        return lateFee;
    }

    public void setLateFee(Long lateFee) {
        this.lateFee = lateFee;
    }

    public Long getDiscountFee() {
        return discountFee;
    }

    public void setDiscountFee(Long discountFee) {
        this.discountFee = discountFee;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getNotes() {
        return notes;
    }

    public void setNotes(String notes) {
        this.notes = notes;
    }

    public PetDetailResponse getPet() {
        return pet;
    }

    public void setPet(PetDetailResponse pet) {
        this.pet = pet;
    }

    public List<CareNoteResponse> getCareNotes() {
        return careNotes;
    }

    public void setCareNotes(List<CareNoteResponse> careNotes) {
        this.careNotes = careNotes;
    }
}
