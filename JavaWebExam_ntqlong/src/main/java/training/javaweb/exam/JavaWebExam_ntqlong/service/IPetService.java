package training.javaweb.exam.JavaWebExam_ntqlong.service;

import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;
import training.javaweb.exam.JavaWebExam_ntqlong.dto.request.PetRequest;
import training.javaweb.exam.JavaWebExam_ntqlong.dto.response.CustomerPetResponse;
import training.javaweb.exam.JavaWebExam_ntqlong.dto.response.PageResponse;
import training.javaweb.exam.JavaWebExam_ntqlong.dto.response.PetDetailResponse;
import training.javaweb.exam.JavaWebExam_ntqlong.dto.response.PetResponse;

import java.util.List;

@Service
public interface IPetService {
    PetResponse createPet(PetRequest request);

    PageResponse<PetResponse> findAllPets(String name, String type, int page, int size);

    PetDetailResponse findById(Long id);

    PetResponse update(Long id, PetRequest request);

    void deleteById(Long id);

    List<PetResponse> filterByType(String type);

    List<PetResponse> findByOwnerId(Long id);

    List<CustomerPetResponse> findCustomerPetsWithStatus(Authentication authentication);
}
