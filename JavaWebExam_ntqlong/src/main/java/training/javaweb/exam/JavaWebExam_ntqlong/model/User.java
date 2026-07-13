package training.javaweb.exam.JavaWebExam_ntqlong.model;

public class User {
    private Long id;
    private String username;
    private String password;
    private String role;
    private Long ownerId;
    private Boolean enabled;

    public User() {

    }

    public User(String username, String password, String role, Long ownerId, Boolean enabled) {
        this.username = username;
        this.password = password;
        this.role = role;
        this.ownerId = ownerId;
        this.enabled = enabled;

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

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }

    public Long getOwnerId() {
        return ownerId;
    }

    public void setOwnerId(Long ownerId) {
        this.ownerId = ownerId;
    }

    public Boolean getEnabled() {
        return enabled;
    }

    public void setEnabled(Boolean enabled) {
        this.enabled = enabled;
    }
}
