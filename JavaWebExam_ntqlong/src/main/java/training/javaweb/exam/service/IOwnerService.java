package training.javaweb.exam.service;

import training.javaweb.exam.dto.request.OwnerRequest;
import training.javaweb.exam.dto.request.UserCreateRequest;
import training.javaweb.exam.dto.response.OwnerDetailResponse;
import training.javaweb.exam.dto.response.OwnerResponse;
import training.javaweb.exam.dto.response.PageResponse;

import java.util.List;

public interface IOwnerService {
    OwnerResponse createOwner(OwnerRequest request);       // A1

    List<OwnerResponse> getAllOwners();                    // A2

    OwnerDetailResponse getOwnerById(Long id);             // A3

    OwnerResponse updateOwner(Long id, OwnerRequest request); // A4

    PageResponse<OwnerResponse> searchOwners(String keyword, String sortBy, String sortDir, int page, int size);      // A5

    void createCustomerAccount(Long ownerId, UserCreateRequest request);              // A6

    void deleteOwner(Long id);                             // A7

}
