package training.javaweb.exam.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import training.javaweb.exam.dto.request.PetRequest;
import training.javaweb.exam.dto.response.CustomerPetResponse;
import training.javaweb.exam.dto.response.OwnerResponse;
import training.javaweb.exam.dto.response.PageResponse;
import training.javaweb.exam.dto.response.PetDetailResponse;
import training.javaweb.exam.dto.response.PetResponse;
import training.javaweb.exam.enums.RecordStatus;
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
    public PetResponse createPet(PetRequest request) {
        Owner owner = ownerRepository.findById(request.getOwnerId())
                .orElseThrow(() -> new NoSuchElementException("Không tìm thấy owner có id " + request.getOwnerId()));
        if (petRepository.existsByOwnerIdAndName(request.getOwnerId(), request.getName(), request.getType())) {
            throw new IllegalStateException("Chủ nuôi đã có thú cưng này trên hệ thống");
        }

        Pet pet = new Pet();
        pet.setName(request.getName());
        pet.setType(request.getType());
        pet.setBreed(request.getBreed());
        pet.setAge(request.getAge());
        pet.setWeight(request.getWeight());
        pet.setImageUrl(request.getImageUrl());
        pet.setOwnerId(owner.getId());
        petRepository.insert(pet);
        return mapToResponse(pet);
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
        log.info("===SV=" + id);
        Pet pet = petRepository.findById(id)
                .orElseThrow(() -> new NoSuchElementException("Không tìm thấy thú cưng"));

        log.info("====" + pet.getName());
        Owner owner = ownerRepository.findById(pet.getOwnerId())
                .orElseThrow(() -> new NoSuchElementException("Dữ liệu lỗi, không tìm thấy chủ nuôi"));

        OwnerResponse ownerResponse = new OwnerResponse(owner.getId(), owner.getName(), owner.getPhone(), owner.getEmail(), owner.getAddress());

        return new PetDetailResponse(pet.getId(), pet.getName(), pet.getType(), pet.getAge(), pet.getWeight(), pet.getImageUrl(), ownerResponse);

    }

    @Override
    public PetResponse update(Long id, PetRequest request) {
        Pet pet = petRepository.findById(id)
                .orElseThrow(() -> new NoSuchElementException("Không tìm thây thú cưng"));
        if (request.getOwnerId() != null) {
            Owner owner = ownerRepository.findById(request.getOwnerId())
                    .orElseThrow(() -> new NoSuchElementException("Không tìm thấy chủ nuôi"));
            pet.setOwnerId(owner.getId());
        }
        if (petRepository.existsByOwnerIdAndName(request.getOwnerId(), request.getName(), request.getType())) {
            throw new IllegalStateException("Chủ nuôi đã có thú cưng này trên hệ thống");
        }

        pet.setName(request.getName());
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
                .orElseThrow(() -> new NoSuchElementException("Không tìm thấy thú cưng"));

        if (boardingRecordsRepository.existsByPetIdAndStatus(id, RecordStatus.BOARDING.name())) {
            throw new IllegalStateException("Không thể xóa. Thú cưng đang được gửi tại trung tâm.");
        }

        petRepository.deleteById(pet.getId());
    }

    @Override
    public List<PetResponse> filterByType(String type) {
        if (type == null) {
            throw new IllegalArgumentException("Type must not be null");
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
    public List<CustomerPetResponse> findCustomerPetsWithStatus(Authentication authentication) {
        CustomUserDetail customUserDetail = (CustomUserDetail) authentication.getPrincipal();
        Long userId = null;
        if (customUserDetail != null) {
            userId = customUserDetail.getId();
        }

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new NoSuchElementException("Không tồn tại người dùng"));
        if (user.getOwnerId() != null) {
            return petRepository.findCustomerPetWithStatus(user.getOwnerId());
        } else {
            throw new IllegalStateException("Tài khoản hiện tại không gán với chủ nuôi nào");
        }
    }
}
