package training.javaweb.exam.JavaWebExam_ntqlong.dto.request;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import training.javaweb.exam.JavaWebExam_ntqlong.validation.PhoneNumber;

public class OwnerRequest {
    @NotBlank(message = "Tên không được để trống")
    private String name;
    @NotBlank(message = "Số điện thoại không được để trống")
    @PhoneNumber
    private String phone;
    @Email(message = "Email không hợp lệ")
    String email;
    private String address;

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getAddress() {
        return address;
    }

    public void setAddress(String address) {
        this.address = address;
    }
}
