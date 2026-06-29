package training.javaweb.practice.dto.request;

import java.math.BigDecimal;
import java.time.LocalDate;

public class PlantUpdateRequest {
    private Long categoryId;
    private BigDecimal price;
    private String description;
    private LocalDate plantedDate;
    private String imageUrl;

    public Long getCategoryId() {
        return categoryId;
    }

    public BigDecimal getPrice() {
        return price;
    }

    public String getDescription() {
        return description;
    }

    public LocalDate getPlantedDate() {
        return plantedDate;
    }

    public String getImageUrl() {
        return imageUrl;
    }
}
