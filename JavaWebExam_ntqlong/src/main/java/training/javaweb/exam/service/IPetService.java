package training.javaweb.exam.service;

import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;
import training.javaweb.exam.dto.request.PetCreateRequest;
import training.javaweb.exam.dto.request.PetUpdateRequest;
import training.javaweb.exam.dto.response.CustomerPetResponse;
import training.javaweb.exam.dto.response.PageResponse;
import training.javaweb.exam.dto.response.PetDetailResponse;
import training.javaweb.exam.dto.response.PetResponse;

import java.util.List;

@Service
public interface IPetService {
    PetResponse createPet(PetCreateRequest request);

    PageResponse<PetResponse> findAllPets(String petName, String type, Long ownerId, String sortBy, String sortDir, int page, int size);

    PetDetailResponse findById(Long id);

    PetResponse update(Long id, PetUpdateRequest request);

    void deleteById(Long id);

    List<PetResponse> filterByType(String type);

    List<PetResponse> findByOwnerId(Long id);

    PageResponse<CustomerPetResponse> findCustomerPetsWithStatus(Authentication authentication, String petName, String type, int page, int size);
}
