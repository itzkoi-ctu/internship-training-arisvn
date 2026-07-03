package training.javaweb.practice.model;


import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;


public class User {
    private Long id;
    private String username;
    private String password;
    private Boolean isActive;
    private LocalDateTime createdAt;
    List<Role> roles = new ArrayList<>();
    public User (){}

    public User(String username, String password, Boolean isActive, LocalDateTime createdAt, List<Role> roles) {
        this.username = username;
        this.password = password;
        this.isActive = isActive;
        this.createdAt = createdAt;
        this.roles = roles;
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

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }


    public Boolean getActive() {
        return isActive;
    }

    public void setActive(Boolean active) {
        isActive = active;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public List<Role> getRoles() {
        return roles;
    }

    public void setRoles(List<Role> roles) {
        this.roles = roles;
    }

    @Override
    public String toString() {
        return "User{" +
                "id=" + id +
                ", username='" + username + '\'' +
                ", password='" + password + '\'' +
                ", isActive=" + isActive +
                ", createdAt=" + createdAt +
                ", roles=" + roles +
                '}';
    }
}
