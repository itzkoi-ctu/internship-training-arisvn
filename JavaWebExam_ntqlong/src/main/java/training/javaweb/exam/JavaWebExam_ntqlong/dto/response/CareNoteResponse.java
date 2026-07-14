package training.javaweb.exam.JavaWebExam_ntqlong.dto.response;

import java.time.LocalDateTime;

public class CareNoteResponse {
    private Long id;
    private Long boardingRecordId;
    private String note;
    private LocalDateTime createdAt;

    public Long getBoardingRecordId() {
        return boardingRecordId;
    }

    public void setBoardingRecordId(Long boardingRecordId) {
        this.boardingRecordId = boardingRecordId;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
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

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
}
