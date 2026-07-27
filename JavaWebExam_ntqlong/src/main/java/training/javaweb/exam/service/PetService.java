package training.javaweb.exam.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import training.javaweb.exam.dto.request.PetCreateRequest;
import training.javaweb.exam.dto.request.PetUpdateRequest;
import training.javaweb.exam.dto.response.CustomerPetResponse;
import training.javaweb.exam.dto.response.OwnerResponse;
import training.javaweb.exam.dto.response.PageResponse;
import training.javaweb.exam.dto.response.PetDetailResponse;
import training.javaweb.exam.dto.response.PetResponse;
import training.javaweb.exam.enums.RecordStatus;
import training.javaweb.exam.model.BoardingRecord;
import training.javaweb.exam.model.Owner;
import training.javaweb.exam.model.Pet;
import training.javaweb.exam.model.User;
import training.javaweb.exam.repository.BoardingRecordsRepository;
import training.javaweb.exam.repository.OwnerRepository;
import training.javaweb.exam.repository.PetRepository;
import training.javaweb.exam.repository.UserRepository;
import training.javaweb.exam.security.CustomUserDetail;

import java.util.ArrayList;
import java.util.List;
import java.util.NoSuchElementException;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class PetService implements IPetService {
    private static final Logger log = LoggerFactory.getLogger(PetService.class);

    @Autowired
    private PetRepository petRepository;
    @Autowired
    private OwnerRepository ownerRepository;
    @Autowired
    private BoardingRecordsRepository boardingRecordsRepository;
    @Autowired
    private UserRepository userRepository;

    @Override
    @Transactional
    public PetResponse createPet(PetCreateRequest request) {
        Owner owner = ownerRepository.findById(request.getOwnerId())
                .orElseThrow(() -> new NoSuchElementException("Khong tim thay owner co id " + request.getOwnerId()));

        validateDuplicatePet(owner.getId(), request.getName(), request.getType(), null);

        Pet pet = new Pet();
        pet.setName(normalizePetName(request.getName()));
        pet.setType(request.getType());
        pet.setBreed(request.getBreed());
        pet.setAge(request.getAge());
        pet.setWeight(request.getWeight());
        pet.setImageUrl(request.getImageUrl());
        pet.setOwnerId(owner.getId());
        petRepository.insert(pet);
        return mapToResponse(pet);
    }

    @Override
    public PageResponse<PetResponse> findAllPets(String petName, String type, Long ownerId, String sortBy, String sortDir, int page, int size) {
        int offset = (page - 1) * size;
        int totalElements = petRepository.countAll(petName, type, ownerId);
        List<PetResponse> items = new ArrayList<>();

        if (totalElements > 0) {
            items = petRepository.findAll(petName, type, ownerId, sortBy, sortDir, size, offset).stream()
                    .map(this::mapToResponse)
                    .collect(Collectors.toList());
        }

        int totalPages = (int) Math.ceil((double) totalElements / size);
        return new PageResponse<>(items, page, totalPages, totalElements, size);
    }

    @Override
    public PetDetailResponse findById(Long id) {
        log.info("Find pet detail {}", id);

        Pet pet = petRepository.findById(id)
                .orElseThrow(() -> new NoSuchElementException("Không tìm thấy thú cưng"));

        Owner owner = ownerRepository.findById(pet.getOwnerId())
                .orElseThrow(() -> new NoSuchElementException("Không tìm thấy chủ nuôi"));

        OwnerResponse ownerResponse = new OwnerResponse(owner.getId(), owner.getName(), owner.getPhone(), owner.getEmail(), owner.getAddress());
        return new PetDetailResponse(pet.getId(), pet.getName(), pet.getType(), pet.getAge(), pet.getWeight(), pet.getImageUrl(), ownerResponse);
    }

    @Override
    public PetResponse update(Long id, PetUpdateRequest request) {
        Pet pet = petRepository.findById(id)
                .orElseThrow(() -> new NoSuchElementException("Không tìm thấy thú cưng"));

        Long ownerId = request.getOwnerId() != null ? request.getOwnerId() : pet.getOwnerId();
        Owner owner = ownerRepository.findById(ownerId)
                .orElseThrow(() -> new NoSuchElementException("Không tìm thấy chủ nuôi"));

        validateDuplicatePet(owner.getId(), request.getName(), request.getType(), pet.getId());

        pet.setOwnerId(owner.getId());
        pet.setName(normalizePetName(request.getName()));
        pet.setType(request.getType());
        pet.setBreed(request.getBreed());
        pet.setAge(request.getAge());
        pet.setWeight(request.getWeight());
        pet.setImageUrl(request.getImageUrl());
        petRepository.update(pet);

        return mapToResponse(pet);
    }

    @Override
    @Transactional
    public void deleteById(Long id) {
        Pet pet = petRepository.findById(id)
                .orElseThrow(() -> new NoSuchElementException("Không tìm thấy thú cưng."));

        if (boardingRecordsRepository.existsByPetIdAndStatus(id, RecordStatus.BOARDING.name())) {
            throw new IllegalStateException("Thú cưng hiện đang gửi tại trung tâm, không thể xóa");
        }

        petRepository.deleteById(pet.getId());
    }

    @Override
    public List<PetResponse> filterByType(String type) {
        if (type == null) {
            throw new IllegalArgumentException("Loại thú cưng không được để trống");
        }

        return petRepository.findByType(type).stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public List<PetResponse> findByOwnerId(Long id) {
        return petRepository.findByOwnerId(id)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public PageResponse<CustomerPetResponse> findCustomerPetsWithStatus(Authentication authentication, String petName, String type, int page, int size) {
        CustomUserDetail customUserDetail = (CustomUserDetail) authentication.getPrincipal();
        Long userId = customUserDetail != null ? customUserDetail.getId() : null;

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new NoSuchElementException("Không tồn tại người dùng"));

        if (user.getOwnerId() == null) {
            throw new IllegalStateException("Tài khoản không gắn với chủ nuôi nào");
        }

        int offset = (page - 1) * size;
        int totalElements = petRepository.countCustomerPetWithStatus(user.getOwnerId(), petName, type);
        List<CustomerPetResponse> items = new java.util.ArrayList<>();

        if (totalElements > 0) {
            items = petRepository.findCustomerPetWithStatus(user.getOwnerId(), petName, type, size, offset);
        }

        int totalPages = (int) Math.ceil((double) totalElements / size);
        return new PageResponse<>(items, page, totalPages, totalElements, size);
    }

    private PetResponse mapToResponse(Pet pet) {
        PetResponse petResponse = new PetResponse();
        petResponse.setId(pet.getId());
        petResponse.setName(pet.getName());
        petResponse.setType(pet.getType());
        petResponse.setBreed(pet.getBreed());
        petResponse.setAge(pet.getAge());
        petResponse.setWeight(pet.getWeight());
        petResponse.setImageUrl(pet.getImageUrl());
        petResponse.setOwnerId(pet.getOwnerId());
        petResponse.setOwnerName(pet.getOwnerName());
        return petResponse;
    }

    private void validateDuplicatePet(Long ownerId, String name, String type, Long currentPetId) {
        String normalizedName = normalizePetName(name);
        boolean duplicated = Boolean.TRUE.equals(
                Optional.ofNullable(currentPetId)
                        .map(id -> petRepository.existsByOwnerIdAndNameExcludingId(ownerId, normalizedName, type, id))
                        .orElseGet(() -> petRepository.existsByOwnerIdAndName(ownerId, normalizedName, type))
        );

        if (duplicated) {
            throw new IllegalStateException("Chủ nuôi đã có thú cưng cùng tên và cùng loại trên hệ thống");
        }
    }

    private String normalizePetName(String name) {
        return name == null ? null : name.trim();
    }
}
