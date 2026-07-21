package training.javaweb.exam.JavaWebExam_ntqlong.dto.response;

public class PetDistributionResponse {
    private String type;
    private Long count;
    private Double percentage;

    public PetDistributionResponse() {
    }

    public PetDistributionResponse(String type, Long count, Double percentage) {
        this.type = type;
        this.count = count;
        this.percentage = percentage;
    }

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }

    public Long getCount() {
        return count;
    }

    public void setCount(Long count) {
        this.count = count;
    }

    public Double getPercentage() {
        return percentage;
    }

    public void setPercentage(Double percentage) {
        this.percentage = percentage;
    }
}
