package training.javaweb.practice.dto.response;

import com.fasterxml.jackson.annotation.JsonPropertyOrder;

import java.util.List;


@JsonPropertyOrder({"totalPlants", "categoryDistribution", "newestPlant"})
public class PlantStatResponse {
    private Integer totalPlants;
    private List<CategoryStatResponse> categoryDistribution;
    private PlantResponse newestPlant;

    public Integer getTotalPlants() {
        return totalPlants;
    }

    public void setTotalPlants(Integer totalPlants) {
        this.totalPlants = totalPlants;
    }

    public List<CategoryStatResponse> getCategoryDistribution() {
        return categoryDistribution;
    }

    public void setCategoryDistribution(List<CategoryStatResponse> categoryDistribution) {
        this.categoryDistribution = categoryDistribution;
    }

    public PlantResponse getNewestPlant() {
        return newestPlant;
    }

    public void setNewestPlant(PlantResponse newestPlant) {
        this.newestPlant = newestPlant;
    }
}
