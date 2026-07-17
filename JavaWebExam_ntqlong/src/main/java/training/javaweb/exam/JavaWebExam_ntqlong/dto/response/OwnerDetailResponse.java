package training.javaweb.exam.JavaWebExam_ntqlong.dto.response;

import java.util.List;

public class OwnerDetailResponse {
    private Long id;
    private String name;
    private String phone;
    private String email;
    private String address;
    private Boolean hasAccount;
    private List<PetResponse> pets;

    public OwnerDetailResponse() {
    }

    public OwnerDetailResponse(Long id, String name, String phone, String email, String address, List<PetResponse> pets) {
        this.id = id;
        this.name = name;
        this.phone = phone;
        this.email = email;
        this.address = address;
        this.pets = pets;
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

    public List<PetResponse> getPets() {
        return pets;
    }

    public void setPets(List<PetResponse> pets) {
        this.pets = pets;
    }

    public Boolean getHasAccount() {
        return hasAccount;
    }

    public void setHasAccount(Boolean hasAccount) {
        this.hasAccount = hasAccount;
    }
}
