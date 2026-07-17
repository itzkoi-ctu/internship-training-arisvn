package training.javaweb.exam.JavaWebExam_ntqlong.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PositiveOrZero;
import training.javaweb.exam.JavaWebExam_ntqlong.enums.PetType;

public class PetRequest {
    @NotBlank(message = "Tên thú cưng không được để trống")
    private String name;
    @NotNull(message = "Loại thú cưng không được để trống")
    private PetType type;
    @NotNull(message = "Giống thú cưng không được để trống")
    private String breed;
    @NotNull(message = "Cân nặng không được để trống")
    @PositiveOrZero(message = "Cân nặng phải lớn hơn hoặc bằng 0")
    private Double weight;
    @NotNull(message = "Tuổi thú cưng không được để trống")
    @PositiveOrZero(message = "Tuổi thú cưng phải lớn hơn hoặc bằng 0")
    private Integer age;
    private String imageUrl;
    private Long ownerId;

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public PetType getType() {
        return type;
    }

    public void setType(PetType type) {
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
