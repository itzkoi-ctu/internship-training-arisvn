package training.javaweb.exam.JavaWebExam_ntqlong.dto.response;

public class RevenueReportResponse {
    private Integer period;
    private Long revenue;

    public RevenueReportResponse() {
    }

    public RevenueReportResponse(Integer period, Long revenue) {
        this.period = period;
        this.revenue = revenue;
    }

    public Integer getPeriod() {
        return period;
    }

    public void setPeriod(Integer period) {
        this.period = period;
    }

    public Long getRevenue() {
        return revenue;
    }

    public void setRevenue(Long revenue) {
        this.revenue = revenue;
    }
}
