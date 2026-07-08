package training.javaweb.practice.dto.response;

public class CategoryResponse {
    private String categoryName;
    private String categoryCode;
    private String description;

    public CategoryResponse () {}

    public CategoryResponse(String categoryName, String categoryCode, String description) {
        this.categoryName = categoryName;
        this.categoryCode = categoryCode;
        this.description = description;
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

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }
}
