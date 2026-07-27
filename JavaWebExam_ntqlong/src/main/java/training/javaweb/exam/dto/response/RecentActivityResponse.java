package training.javaweb.exam.dto.response;

public class RecentActivityResponse {
    private Long recordId;
    private String petName;
    private String petType;
    private String ownerName;
    private String status;
    private String checkInDate;
    private String actualCheckOut;
    private Long totalFee;
    private boolean isPetDeleted;
    private boolean isOwnerDeleted;

    public RecentActivityResponse() {
    }

    public Long getRecordId() {
        return recordId;
    }

    public void setRecordId(Long recordId) {
        this.recordId = recordId;
    }

    public String getPetName() {
        return petName;
    }

    public void setPetName(String petName) {
        this.petName = petName;
    }

    public String getPetType() {
        return petType;
    }

    public void setPetType(String petType) {
        this.petType = petType;
    }

    public String getOwnerName() {
        return ownerName;
    }

    public void setOwnerName(String ownerName) {
        this.ownerName = ownerName;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getCheckInDate() {
        return checkInDate;
    }

    public void setCheckInDate(String checkInDate) {
        this.checkInDate = checkInDate;
    }

    public String getActualCheckOut() {
        return actualCheckOut;
    }

    public void setActualCheckOut(String actualCheckOut) {
        this.actualCheckOut = actualCheckOut;
    }

    public Long getTotalFee() {
        return totalFee;
    }

    public void setTotalFee(Long totalFee) {
        this.totalFee = totalFee;
    }

    public boolean isPetDeleted() {
        return isPetDeleted;
    }

    public void setPetDeleted(boolean petDeleted) {
        isPetDeleted = petDeleted;
    }

    public boolean isOwnerDeleted() {
        return isOwnerDeleted;
    }

    public void setOwnerDeleted(boolean ownerDeleted) {
        isOwnerDeleted = ownerDeleted;
    }
}
