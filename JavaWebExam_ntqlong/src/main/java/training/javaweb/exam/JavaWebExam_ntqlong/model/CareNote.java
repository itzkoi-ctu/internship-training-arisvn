package training.javaweb.exam.JavaWebExam_ntqlong.model;

import java.time.LocalDateTime;

public class CareNote {
    private Long id;
    private Long boardingRecordId;
    private String note;
    private LocalDateTime createdAt;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getBoardingRecordId() {
        return boardingRecordId;
    }

    public void setBoardingRecordId(Long boardingRecordId) {
        this.boardingRecordId = boardingRecordId;
    }

    public String getNote() {
        return note;
    }

    public void setNote(String note) {
        this.note = note;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdDate) {
        this.createdAt = createdDate;
    }
}
