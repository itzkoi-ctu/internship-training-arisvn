package training.javaweb.exam.dto.response;

import java.math.BigDecimal;
import java.time.LocalDate;

public class BoardingRecordResponse {
    private Long id;
    private Long petId;
    private String petName;
    private LocalDate checkInDate;
    private LocalDate expectedCheckOutDate;
    private LocalDate actualCheckOut;
    private String ownerName;
    private Long baseFee;
    private Long totalFee;
    private Long lateFee;
    private Long discountFee;
    private Long pricePerDay;
    private String status;
    private String notes;
    private LocalDate createdAt;

    public BoardingRecordResponse() {
    }

    public BoardingRecordResponse(Long id, Long petId, String petName, LocalDate checkInDate, LocalDate expectedCheckOutDate, LocalDate actualCheckOut, String ownerName, Long baseFee, Long totalFee, Long lateFee, Long discountFee, Long pricePerDay, String status, String notes, LocalDate createdAt) {
        this.id = id;
        this.petId = petId;
        this.petName = petName;
        this.checkInDate = checkInDate;
        this.expectedCheckOutDate = expectedCheckOutDate;
        this.actualCheckOut = actualCheckOut;
        this.ownerName = ownerName;
        this.baseFee = baseFee;
        this.totalFee = totalFee;
        this.lateFee = lateFee;
        this.discountFee = discountFee;
        this.pricePerDay = pricePerDay;
        this.status = status;
        this.notes = notes;
        this.createdAt = createdAt;
    }

    public Long getPricePerDay() {
        return pricePerDay;
    }

    public void setPricePerDay(Long pricePerDay) {
        this.pricePerDay = pricePerDay;
    }

    public String getPetName() {
        return petName;
    }

    public void setPetName(String petName) {
        this.petName = petName;
    }

    public String getOwnerName() {
        return ownerName;
    }

    public void setOwnerName(String ownerName) {
        this.ownerName = ownerName;
    }

    public LocalDate getExpectedCheckOutDate() {
        return expectedCheckOutDate;
    }

    public void setExpectedCheckOutDate(LocalDate expectedCheckOutDate) {
        this.expectedCheckOutDate = expectedCheckOutDate;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getPetId() {
        return petId;
    }

    public void setPetId(Long petId) {
        this.petId = petId;
    }

    public LocalDate getCheckInDate() {
        return checkInDate;
    }

    public void setCheckInDate(LocalDate checkInDate) {
        this.checkInDate = checkInDate;
    }

    public LocalDate getActualCheckOut() {
        return actualCheckOut;
    }

    public void setActualCheckOut(LocalDate actualCheckOut) {
        this.actualCheckOut = actualCheckOut;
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

    public LocalDate getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDate createdAt) {
        this.createdAt = createdAt;
    }

    private Boolean isPetDeleted;
    private Boolean isOwnerDeleted;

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
