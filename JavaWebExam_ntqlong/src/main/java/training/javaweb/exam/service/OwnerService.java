package training.javaweb.exam.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import training.javaweb.exam.dto.request.OwnerRequest;
import training.javaweb.exam.dto.request.UserCreateRequest;
import training.javaweb.exam.dto.response.OwnerDetailResponse;
import training.javaweb.exam.dto.response.OwnerResponse;
import training.javaweb.exam.dto.response.PageResponse;
import training.javaweb.exam.dto.response.PetResponse;
import training.javaweb.exam.enums.RecordStatus;
import training.javaweb.exam.enums.Role;
import training.javaweb.exam.model.Owner;
import training.javaweb.exam.model.Pet;
import training.javaweb.exam.model.User;
import training.javaweb.exam.repository.BoardingRecordsRepository;
import training.javaweb.exam.repository.OwnerRepository;
import training.javaweb.exam.repository.PetRepository;
import training.javaweb.exam.repository.UserRepository;

import java.util.ArrayList;
import java.util.List;
import java.util.NoSuchElementException;
import java.util.stream.Collectors;

@Service
public class OwnerService implements IOwnerService {
    @Autowired
    private OwnerRepository ownerRepository;
    @Autowired
    private UserRepository userRepository;
    @Autowired
    private PetRepository petRepository;
    @Autowired
    private PasswordEncoder passwordEncoder;
    @Autowired
    private BoardingRecordsRepository boardingRecordsRepository;


    @Override
    @Transactional
    public OwnerResponse createOwner(OwnerRequest request) {
        if (ownerRepository.existsByPhone(request.getPhone())) {
            throw new IllegalArgumentException("Số điện thoại " + request.getPhone() + " đã được đăng ký");
        }
        Owner owner = new Owner();
        owner.setName(request.getName());
        owner.setPhone(request.getPhone());
        owner.setAddress(request.getAddress());
        owner.setEmail(request.getEmail());

        ownerRepository.insert(owner);

        return mapToResponse(owner);
    }

    @Override
    public List<OwnerResponse> getAllOwners() {

        return ownerRepository.findAll().stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());

    }

    @Override
    public OwnerDetailResponse getOwnerById(Long id) {
        Owner owner = ownerRepository.findById(id)
                .orElseThrow(() -> new NoSuchElementException("Không tìm thấy chủ nuôi có id " + id));
        boolean hasAccount = userRepository.existsByOwnerId(id);

        List<PetResponse> pets = petRepository.findByOwnerId(id).stream()
                .map(this::mapPetToResponse)
                .collect(Collectors.toList());
        OwnerDetailResponse response = new OwnerDetailResponse(
                owner.getId(), owner.getName(), owner.getPhone(), owner.getEmail(), owner.getAddress(), pets
        );
        response.setHasAccount(hasAccount);
        return response;
    }

    @Override
    @Transactional
    public OwnerResponse updateOwner(Long id, OwnerRequest request) {
        Owner owner = ownerRepository.findById(id)
                .orElseThrow(() -> new NoSuchElementException("Không tìm thấy owner với id " + id));
        if (ownerRepository.existsByPhoneAndNotId(request.getPhone(), id)) {
            throw new IllegalArgumentException("Số điện thoại này đã được đăng ký bởi người dùng khác");

        }
        owner.setName(request.getName());
        owner.setEmail(request.getEmail());
        owner.setAddress(request.getAddress());
        owner.setPhone(request.getPhone());
        ownerRepository.update(owner);
        return mapToResponse(owner);
    }

    @Override
    public PageResponse<OwnerResponse> searchOwners(String keyword, String sortBy, String sortDir, int page, int size) {
        int offset = (page - 1) * size;
        int totalElements = ownerRepository.countByNameOrPhone(keyword);
        List<OwnerResponse> items = new ArrayList<>();
        if (totalElements > 0) {
            items = ownerRepository.searchByNameOrPhone(keyword, sortBy, sortDir, size, offset).stream()
                    .map(this::mapToResponse)
                    .collect(Collectors.toList());
        }
        int totalPages = (int) Math.ceil((double) totalElements / size);
        return new PageResponse<>(items, page, totalPages, totalElements, size);
    }

    @Override
    @Transactional
    public void createCustomerAccount(Long ownerId, UserCreateRequest request) {
        Owner owner = ownerRepository.findById(ownerId)
                .orElseThrow(() -> new NoSuchElementException("Không tìm thấy chủ nuôi"));
        if (userRepository.existsByOwnerId(ownerId)) {
            throw new IllegalStateException("Chủ nuôi này đã có tài khoản customer");
        }
        if (userRepository.existsByUsername(request.getUsername())) {
            throw new IllegalArgumentException("Username đã tồn tại trong hệ thống");
        }


        User user = new User();
        user.setOwnerId(ownerId);
        if (request.getUsername() == null || request.getUsername().isBlank()) {
            user.setUsername(owner.getPhone());
        } else if (request.getUsername().equals(owner.getPhone())) {
            user.setUsername(owner.getPhone());
        } else {
            user.setUsername(request.getUsername());
        }

        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRole(Role.ROLE_CUSTOMER.name());
        user.setEnabled(true);
        userRepository.insert(user);

    }

    @Override
    @Transactional
    public void deleteOwner(Long id) {
        Owner owner = ownerRepository.findById(id)
                .orElseThrow(() -> new NoSuchElementException("Không tìm thấy owner có id " + id));

        List<Pet> ownerPets = petRepository.findByOwnerId(id);
        if (!ownerPets.isEmpty()) {
            ownerPets.forEach(pet -> {
                boolean petOnBoard = boardingRecordsRepository.existsByPetIdAndStatus(pet.getId(), RecordStatus.BOARDING.name());
                if (petOnBoard) {
                    throw new IllegalStateException("Không thể xóa, chủ nuôi có thú cưng đang được gửi tại trung tâm");
                }

            });
        }


        petRepository.deleteByOwnerId(owner.getId());
        userRepository.deleteByOwnerId(owner.getId());
        ownerRepository.delete(owner.getId());

    }

    private OwnerResponse mapToResponse(Owner owner) {
        OwnerResponse ownerResponse = new OwnerResponse();
        ownerResponse.setId(owner.getId());
        ownerResponse.setName(owner.getName());
        ownerResponse.setPhone(owner.getPhone());
        ownerResponse.setAddress(owner.getAddress());
        ownerResponse.setEmail(owner.getEmail());
        ownerResponse.setHasAccount(userRepository.existsByOwnerId(owner.getId()));
        ownerResponse.setPetCount(petRepository.countByOwnerId(owner.getId()));
        return ownerResponse;
    }

    private PetResponse mapPetToResponse(Pet pet) {
        PetResponse response = new PetResponse();
        response.setId(pet.getId());
        response.setName(pet.getName());
        response.setType(pet.getType());
        response.setBreed(pet.getBreed());
        response.setAge(pet.getAge());
        response.setWeight(pet.getWeight());
        response.setImageUrl(pet.getImageUrl());
        response.setOwnerId(pet.getOwnerId());
        response.setOwnerName(pet.getOwnerName());
        return response;
    }
}
