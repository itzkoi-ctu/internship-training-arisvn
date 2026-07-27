package training.javaweb.exam.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public class CareNoteRequest {
    @NotNull(message = "ID phiếu gửi không được để trống")
    private Long boardingRecordId;
    @NotBlank(message = "Nội dung ghi chú không được để trống")
    @Size(max = 2000, message = "Ghi chú chăm sóc không được vượt quá 2000 ký tự")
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
