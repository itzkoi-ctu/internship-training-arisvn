package training.javaweb.exam.dto.response;

import java.time.LocalDateTime;

public class AiSummaryResponse {
    private String summary;
    private LocalDateTime generatedAt;

    public AiSummaryResponse() {
    }

    public AiSummaryResponse(String summary) {
        this.summary = summary;
        this.generatedAt = LocalDateTime.now();
    }

    public String getSummary() {
        return summary;
    }

    public void setSummary(String summary) {
        this.summary = summary;
    }

    public LocalDateTime getGeneratedAt() {
        return generatedAt;
    }

    public void setGeneratedAt(LocalDateTime generatedAt) {
        this.generatedAt = generatedAt;
    }
}
