package training.javaweb.exam.dto.response;

public class TopOwnerResponse {
    private Long ownerId;
    private String ownerName;
    private long totalBoardings;
    private long totalRevenue;

    public TopOwnerResponse() {
    }

    public Long getOwnerId() {
        return ownerId;
    }

    public void setOwnerId(Long ownerId) {
        this.ownerId = ownerId;
    }

    public String getOwnerName() {
        return ownerName;
    }

    public void setOwnerName(String ownerName) {
        this.ownerName = ownerName;
    }

    public long getTotalBoardings() {
        return totalBoardings;
    }

    public void setTotalBoardings(long totalBoardings) {
        this.totalBoardings = totalBoardings;
    }

    public long getTotalRevenue() {
        return totalRevenue;
    }

    public void setTotalRevenue(long totalRevenue) {
        this.totalRevenue = totalRevenue;
    }
}
