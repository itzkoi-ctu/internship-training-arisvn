package training.javaweb.practice.dto.request;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.math.BigDecimal;
import java.time.LocalDate;


public class PlantCreateRequest {
    @NotBlank(message = "Plant name must not be blank")
    private String name;
    @NotNull(message = "Category must not be blank")
    private String categoryCode;
    @NotNull(message = "Price must not be blank")
    @Min(value = 1000, message = "Price must start with 1000 vnđ")
    private BigDecimal price;


    @NotNull(message = "Quantity must not be blank")
    @Min(value = 0, message = "Quantity must start with 10")
    private Integer quantity;

    @NotNull(message = "Planted date must not be blank")
    private LocalDate plantedDate;
    private String description;
    private String imageUrl;

    public Integer getQuantity() {
        return quantity;
    }


    public String getName() {
        return name;
    }

    public String getCategoryCode() {
        return categoryCode;
    }

    public BigDecimal getPrice() {
        return price;
    }

    public LocalDate getPlantedDate() {
        return plantedDate;
    }

    public String getDescription() {
        return description;
    }

    public String getImageUrl() {
        return imageUrl;
    }
}
