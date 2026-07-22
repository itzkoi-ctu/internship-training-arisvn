package training.javaweb.exam.service;

import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;
import training.javaweb.exam.dto.request.PetRequest;
import training.javaweb.exam.dto.response.CustomerPetResponse;
import training.javaweb.exam.dto.response.PageResponse;
import training.javaweb.exam.dto.response.PetDetailResponse;
import training.javaweb.exam.dto.response.PetResponse;

import java.util.List;

@Service
public interface IPetService {
    PetResponse createPet(PetRequest request);

    PageResponse<PetResponse> findAllPets(String petName, String type, Long ownerId, String sortBy, String sortDir, int page, int size);

    PetDetailResponse findById(Long id);

    PetResponse update(Long id, PetRequest request);

    void deleteById(Long id);

    List<PetResponse> filterByType(String type);

    List<PetResponse> findByOwnerId(Long id);

    List<CustomerPetResponse> findCustomerPetsWithStatus(Authentication authentication);
}
