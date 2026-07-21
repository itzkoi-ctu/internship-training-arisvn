package training.javaweb.exam.JavaWebExam_ntqlong.dto.response;

import java.util.List;

public class DashboardOverviewResponse {
    private Long totalOwners;
    private Long totalPets;
    private Long currentBoardingCount;
    private Long totalRevenue;
    private Long totalCareNotes;
    private TopPetResponse topPet;
    private List<PetDistributionResponse> petDistribution;


    public DashboardOverviewResponse() {
    }

    public DashboardOverviewResponse(Long totalOwners, Long totalPets, Long currentBoardingCount, Long totalRevenue, Long totalCareNotes, TopPetResponse topPet, List<PetDistributionResponse> petDistribution) {
        this.totalOwners = totalOwners;
        this.totalPets = totalPets;
        this.currentBoardingCount = currentBoardingCount;
        this.totalRevenue = totalRevenue;
        this.totalCareNotes = totalCareNotes;
        this.topPet = topPet;
        this.petDistribution = petDistribution;
    }

    public Long getTotalOwners() {
        return totalOwners;
    }

    public void setTotalOwners(Long totalOwners) {
        this.totalOwners = totalOwners;
    }

    public Long getTotalPets() {
        return totalPets;
    }

    public void setTotalPets(Long totalPets) {
        this.totalPets = totalPets;
    }

    public Long getCurrentBoardingCount() {
        return currentBoardingCount;
    }

    public void setCurrentBoardingCount(Long currentBoardingCount) {
        this.currentBoardingCount = currentBoardingCount;
    }

    public Long getTotalRevenue() {
        return totalRevenue;
    }

    public void setTotalRevenue(Long totalRevenue) {
        this.totalRevenue = totalRevenue;
    }

    public Long getTotalCareNotes() {
        return totalCareNotes;
    }

    public void setTotalCareNotes(Long totalCareNotes) {
        this.totalCareNotes = totalCareNotes;
    }

    public TopPetResponse getTopPet() {
        return topPet;
    }

    public void setTopPet(TopPetResponse topPet) {
        this.topPet = topPet;
    }

    public List<PetDistributionResponse> getPetDistribution() {
        return petDistribution;
    }

    public void setPetDistribution(List<PetDistributionResponse> petDistribution) {
        this.petDistribution = petDistribution;
    }
}
