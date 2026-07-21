package training.javaweb.exam.JavaWebExam_ntqlong.dto.response;

public class TopPetResponse {
    private Long petId;
    private String petName;
    private String type;
    private String breed;
    private Long totalBoardings;

    public TopPetResponse() {
    }

    public TopPetResponse(Long petId, String petName, String type, String breed, Long totalBoardings) {
        this.petId = petId;
        this.petName = petName;
        this.type = type;
        this.breed = breed;
        this.totalBoardings = totalBoardings;
    }

    public Long getPetId() {
        return petId;
    }

    public void setPetId(Long petId) {
        this.petId = petId;
    }

    public String getPetName() {
        return petName;
    }

    public void setPetName(String petName) {
        this.petName = petName;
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

    public Long getTotalBoardings() {
        return totalBoardings;
    }

    public void setTotalBoardings(Long totalBoardings) {
        this.totalBoardings = totalBoardings;
    }
}
