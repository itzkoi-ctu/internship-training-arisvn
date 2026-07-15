package training.javaweb.exam.JavaWebExam_ntqlong.enums;

import com.fasterxml.jackson.annotation.JsonCreator;
import com.fasterxml.jackson.annotation.JsonValue;

public enum PetType {
    Dog("Dog"),
    Cat("Cat"),
    Bird("Bird"),
    Rabbit("Rabbit"),
    Other("Other");

    private final String value;

    PetType(String value) {
        this.value = value;
    }

    public String getValue() {
        return value;
    }

    @JsonValue
    public String toJson() {
        return value;
    }

    @JsonCreator
    public static PetType fromString(String val) {
        if (val == null) return null;
        for (PetType type : PetType.values()) {
            if (type.value.equalsIgnoreCase(val.trim())) {
                return type;
            }
        }
        throw new IllegalArgumentException("Loại thú cưng không hợp lệ. Chỉ chấp nhận: Dog, Cat, Bird, Rabbit, Other");
    }
}