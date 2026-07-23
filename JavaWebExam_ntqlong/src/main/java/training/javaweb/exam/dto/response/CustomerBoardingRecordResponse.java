package training.javaweb.exam.dto.response;

public class CustomerBoardingRecordResponse extends BoardingRecordResponse {
    private Long daysBoardedSoFar;
    private Long remainingDays;
    private Long estimatedTotalCost;
    private Long discountFee;

    public Long getDaysBoardedSoFar() {
        return daysBoardedSoFar;
    }

    public void setDaysBoardedSoFar(Long daysBoardedSoFar) {
        this.daysBoardedSoFar = daysBoardedSoFar;
    }

    public Long getRemainingDays() {
        return remainingDays;
    }

    public void setRemainingDays(Long remainingDays) {
        this.remainingDays = remainingDays;
    }

    public Long getEstimatedTotalCost() {
        return estimatedTotalCost;
    }

    public void setEstimatedTotalCost(Long estimatedTotalCost) {
        this.estimatedTotalCost = estimatedTotalCost;
    }

    public Long getDiscountFee() {
        return discountFee;
    }

    public void setDiscountFee(Long discountFee) {
        this.discountFee = discountFee;
    }
}
