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
    private String petName;
    private List<CareNoteResponse> careNotes;
    private PetDetailResponse pet;
    private Boolean isPetDeleted;
    private Boolean isOwnerDeleted;

    public BoardingDetailResponse() {
    }

    public BoardingDetailResponse(Long id, LocalDate checkInDate, LocalDate expectedCheckOutDate, LocalDate actualCheckOut, Long pricePerDay, Long baseFee, Long totalFee, Long lateFee, Long discountFee, String status, String notes, String petName, List<CareNoteResponse> careNotes, PetDetailResponse pet, Boolean isPetDeleted, Boolean isOwnerDeleted) {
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
        this.petName = petName;
        this.careNotes = careNotes;
        this.pet = pet;
        this.isPetDeleted = isPetDeleted;
        this.isOwnerDeleted = isOwnerDeleted;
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

    public String getPetName() {
        return petName;
    }

    public void setPetName(String petName) {
        this.petName = petName;
    }

    public List<CareNoteResponse> getCareNotes() {
        return careNotes;
    }

    public void setCareNotes(List<CareNoteResponse> careNotes) {
        this.careNotes = careNotes;
    }

    public PetDetailResponse getPet() {
        return pet;
    }

    public void setPet(PetDetailResponse pet) {
        this.pet = pet;
    }

    public Boolean getIsPetDeleted() {
        return isPetDeleted;
    }

    public void setIsPetDeleted(Boolean isPetDeleted) {
        this.isPetDeleted = isPetDeleted;
    }

    public Boolean getIsOwnerDeleted() {
        return isOwnerDeleted;
    }

    public void setIsOwnerDeleted(Boolean isOwnerDeleted) {
        this.isOwnerDeleted = isOwnerDeleted;
    }
}
