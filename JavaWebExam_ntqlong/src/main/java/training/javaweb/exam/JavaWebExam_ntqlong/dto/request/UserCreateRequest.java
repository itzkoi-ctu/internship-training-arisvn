package training.javaweb.exam.JavaWebExam_ntqlong.dto.request;

import jakarta.validation.constraints.NotNull;

public class UserCreateRequest {
    @NotNull(message = "username không được để trống")
    private String username;
    @NotNull(message = "Password không được để trống")
    private String password;

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }
}
