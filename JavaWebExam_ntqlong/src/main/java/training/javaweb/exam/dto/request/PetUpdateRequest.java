package training.javaweb.exam.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PositiveOrZero;
import jakarta.validation.constraints.Size;
import jakarta.validation.constraints.Max;

public class PetUpdateRequest {
    @NotBlank(message = "Tên thú cưng không được để trống")
    @Size(max = 100, message = "Tên thú cưng không được vượt quá 100 ký tự")
    private String name;

    @NotBlank(message = "Loại thú cưng không được để trống")
    @Size(max = 20, message = "Loại thú cưng không được vượt quá 20 ký tự")
    private String type;

    @NotBlank(message = "Giống thú cưng không được để trống")
    @Size(max = 100, message = "Giống thú cưng không được vượt quá 100 ký tự")
    private String breed;

    @NotNull(message = "Cân nặng không được để trống")
    @PositiveOrZero(message = "Cân nặng phải lớn hơn hoặc bằng 0")
    @Max(value = 200, message = "Cân nặng không thực tế (tối đa 200kg)")
    private Double weight;

    @NotNull(message = "Tuổi thú cưng không được để trống")
    @PositiveOrZero(message = "Tuổi thú cưng phải lớn hơn hoặc bằng 0")
    @Max(value = 100, message = "Tuổi thú cưng không hợp lệ (tối đa 100)")
    private Integer age;

    @Size(max = 500, message = "Đường dẫn ảnh không được vượt quá 500 ký tự")
    private String imageUrl;

    // ownerId is optional when updating, to allow update without owner transfer
    private Long ownerId;

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }

    public String getBreed() {
        return breed;
    }

    public void setBreed(String breed) {
        this.breed = breed;
    }

    public Double getWeight() {
        return weight;
    }

    public void setWeight(Double weight) {
        this.weight = weight;
    }

    public Integer getAge() {
        return age;
    }

    public void setAge(Integer age) {
        this.age = age;
    }

    public String getImageUrl() {
        return imageUrl;
    }

    public void setImageUrl(String imageUrl) {
        this.imageUrl = imageUrl;
    }

    public Long getOwnerId() {
        return ownerId;
    }

    public void setOwnerId(Long ownerId) {
        this.ownerId = ownerId;
    }
}
