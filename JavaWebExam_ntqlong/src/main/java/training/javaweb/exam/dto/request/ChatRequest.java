package training.javaweb.exam.dto.request;

import jakarta.validation.constraints.NotBlank;

public class ChatRequest {
    @NotBlank(message = "Câu hỏi không được để trống")
    private String message;

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }
}
