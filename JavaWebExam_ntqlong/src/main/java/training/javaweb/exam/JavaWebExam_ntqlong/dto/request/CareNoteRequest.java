package training.javaweb.exam.JavaWebExam_ntqlong.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public class CareNoteRequest {
    @NotNull(message = "ID phiếu gửi không được để trống")
    private Long boardingRecordId;
    @NotBlank(message = "Nội dung ghi chú không được để trống")
    private String note;

    public String getNote() {
        return note;
    }

    public void setNote(String note) {
        this.note = note;
    }

    public Long getBoardingRecordId() {
        return boardingRecordId;
    }

    public void setBoardingRecordId(Long boardingRecordId) {
        this.boardingRecordId = boardingRecordId;
    }
}
