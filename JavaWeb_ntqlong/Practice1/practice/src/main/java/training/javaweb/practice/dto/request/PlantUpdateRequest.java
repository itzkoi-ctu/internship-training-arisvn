package training.javaweb.practice.dto.request;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

import java.math.BigDecimal;
import java.time.LocalDate;

public class PlantUpdateRequest {

    @NotNull(message = "Plant name must not be null")
    private String name;
    @NotNull(message = "Category must not be null")
    private String categoryCode;
    @NotNull(message = "Price must not be blank")
    @Min(value = 1000, message = "Price must start with 1000 vnđ")
    private BigDecimal price;

    @NotNull(message = "Quantity must not be blank")
    private Integer quantity;

    @NotNull(message = "Planted date must not be blank")
    private LocalDate plantedDate;
    private String description;
    private String imageUrl;


    public String getName() {
        return name;
    }

    public String getCategoryCode() {
        return categoryCode;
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

    public Integer getQuantity() {
        return quantity;
    }

    public void setName(String name) {
        this.name = name;
    }

    public void setCategoryCode(String categoryCode) {
        this.categoryCode = categoryCode;
    }

    public void setPrice(BigDecimal price) {
        this.price = price;
    }

    public void setQuantity(Integer quantity) {
        this.quantity = quantity;
    }

    public void setPlantedDate(LocalDate plantedDate) {
        this.plantedDate = plantedDate;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public void setImageUrl(String imageUrl) {
        this.imageUrl = imageUrl;
    }
}
