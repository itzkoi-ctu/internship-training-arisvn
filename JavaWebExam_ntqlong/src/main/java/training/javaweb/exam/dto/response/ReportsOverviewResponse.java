package training.javaweb.exam.dto.response;

import java.util.List;

public class ReportsOverviewResponse {
    private long totalRevenue;
    private long totalBoardings;
    private double averageLengthOfStay;
    private double lateReturnRate;
    private List<TopOwnerResponse> topOwners;
    private List<TopPetResponse> topPets;
    private List<PetDistributionResponse> petDistribution;

    public ReportsOverviewResponse() {
    }

    public ReportsOverviewResponse(long totalRevenue, long totalBoardings, double averageLengthOfStay, double lateReturnRate, List<TopOwnerResponse> topOwners, List<TopPetResponse> topPets, List<PetDistributionResponse> petDistribution) {
        this.totalRevenue = totalRevenue;
        this.totalBoardings = totalBoardings;
        this.averageLengthOfStay = averageLengthOfStay;
        this.lateReturnRate = lateReturnRate;
        this.topOwners = topOwners;
        this.topPets = topPets;
        this.petDistribution = petDistribution;
    }

    public long getTotalRevenue() {
        return totalRevenue;
    }

    public void setTotalRevenue(long totalRevenue) {
        this.totalRevenue = totalRevenue;
    }

    public long getTotalBoardings() {
        return totalBoardings;
    }

    public void setTotalBoardings(long totalBoardings) {
        this.totalBoardings = totalBoardings;
    }

    public double getAverageLengthOfStay() {
        return averageLengthOfStay;
    }

    public void setAverageLengthOfStay(double averageLengthOfStay) {
        this.averageLengthOfStay = averageLengthOfStay;
    }

    public double getLateReturnRate() {
        return lateReturnRate;
    }

    public void setLateReturnRate(double lateReturnRate) {
        this.lateReturnRate = lateReturnRate;
    }

    public List<TopOwnerResponse> getTopOwners() {
        return topOwners;
    }

    public void setTopOwners(List<TopOwnerResponse> topOwners) {
        this.topOwners = topOwners;
    }

    public List<TopPetResponse> getTopPets() {
        return topPets;
    }

    public void setTopPets(List<TopPetResponse> topPets) {
        this.topPets = topPets;
    }

    public List<PetDistributionResponse> getPetDistribution() {
        return petDistribution;
    }

    public void setPetDistribution(List<PetDistributionResponse> petDistribution) {
        this.petDistribution = petDistribution;
    }
}
