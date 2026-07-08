package training.javaweb.practice.dto.response;


import com.fasterxml.jackson.annotation.JsonInclude;

import java.time.LocalDateTime;
import java.util.List;

@JsonInclude(JsonInclude.Include.NON_NULL)
public class UserResponse {
    private Long id;
    private String username;
    private Boolean isActive;
    private List<String> roles;
    private LocalDateTime createdAt;

    public UserResponse() {
    }

    ;

    public UserResponse(String username, List<String> roles) {
        this.username = username;
        this.roles = roles;
    }

    public UserResponse(Long id, String username, Boolean isActive, List<String> roles, LocalDateTime createdAt) {
        this.id = id;
        this.username = username;
        this.isActive = isActive;
        this.roles = roles;
        this.createdAt = createdAt;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }


    public Boolean getActive() {
        return isActive;
    }

    public void setActive(Boolean active) {
        isActive = active;
    }

    public List<String> getRoles() {
        return roles;
    }

    public void setRoles(List<String> roles) {
        this.roles = roles;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
}
