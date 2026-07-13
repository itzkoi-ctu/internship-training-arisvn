package training.javaweb.exam.JavaWebExam_ntqlong.dto.request;

import java.time.LocalDate;

public class BoardingRecordRequest {
    private Long petId;
    private LocalDate checkInDate;
    private String notes;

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

    public String getNotes() {
        return notes;
    }

    public void setNotes(String notes) {
        this.notes = notes;
    }
}
