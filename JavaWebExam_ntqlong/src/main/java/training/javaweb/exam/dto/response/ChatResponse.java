package training.javaweb.exam.dto.response;

import java.time.LocalDateTime;

public class ChatResponse {
    private String reply;
    private LocalDateTime timestamp;

    public ChatResponse() {
    }

    public ChatResponse(String reply) {
        this.reply = reply;
        this.timestamp = LocalDateTime.now();
    }

    public String getReply() {
        return reply;
    }

    public void setReply(String reply) {
        this.reply = reply;
    }

    public LocalDateTime getTimestamp() {
        return timestamp;
    }

    public void setTimestamp(LocalDateTime timestamp) {
        this.timestamp = timestamp;
    }
}
