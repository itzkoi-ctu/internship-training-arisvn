package training.javaweb.practice.dto.response;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;


public class PlantResponse {
    private Long id;
    private String name;
    private BigDecimal price;
    private Integer quantity;
    private LocalDate plantedDate;
    private String description;
    private String imageUrl;
    private LocalDateTime createdAt;
    private Long categoryId;
    private String categoryName;
    private String categoryCode;

    public PlantResponse() {
    }

    public PlantResponse(Long id, String name, BigDecimal price, LocalDate plantedDate, String description, String imageUrl, LocalDateTime createdAt, Long categoryId, String categoryName, String categoryCode) {
        this.id = id;
        this.name = name;
        this.price = price;
        this.plantedDate = plantedDate;
        this.description = description;
        this.imageUrl = imageUrl;
        this.createdAt = createdAt;
        this.categoryId = categoryId;
        this.categoryName = categoryName;
        this.categoryCode = categoryCode;
    }

    public Integer getQuantity() {
        return quantity;
    }

    public void setQuantity(Integer quantity) {
        this.quantity = quantity;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public BigDecimal getPrice() {
        return price;
    }

    public void setPrice(BigDecimal price) {
        this.price = price;
    }

    public LocalDate getPlantedDate() {
        return plantedDate;
    }

    public void setPlantedDate(LocalDate plantedDate) {
        this.plantedDate = plantedDate;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getImageUrl() {
        return imageUrl;
    }

    public void setImageUrl(String imageUrl) {
        this.imageUrl = imageUrl;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public Long getCategoryId() {
        return categoryId;
    }

    public void setCategoryId(Long categoryId) {
        this.categoryId = categoryId;
    }

    public String getCategoryName() {
        return categoryName;
    }

    public void setCategoryName(String categoryName) {
        this.categoryName = categoryName;
    }

    public String getCategoryCode() {
        return categoryCode;

    }

    public void setCategoryCode(String categoryCode) {
        this.categoryCode = categoryCode;
    }
}
