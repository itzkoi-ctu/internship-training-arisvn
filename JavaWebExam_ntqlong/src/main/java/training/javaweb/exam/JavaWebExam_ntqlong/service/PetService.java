package training.javaweb.exam.JavaWebExam_ntqlong.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import training.javaweb.exam.JavaWebExam_ntqlong.dto.request.PetRequest;
import training.javaweb.exam.JavaWebExam_ntqlong.dto.response.*;
import training.javaweb.exam.JavaWebExam_ntqlong.model.Owner;
import training.javaweb.exam.JavaWebExam_ntqlong.model.Pet;
import training.javaweb.exam.JavaWebExam_ntqlong.model.User;
import training.javaweb.exam.JavaWebExam_ntqlong.persistence.mapper.PetMapper;
import training.javaweb.exam.JavaWebExam_ntqlong.repository.BoardingRecordsRepository;
import training.javaweb.exam.JavaWebExam_ntqlong.repository.OwnerRepository;
import training.javaweb.exam.JavaWebExam_ntqlong.repository.PetRepository;
import training.javaweb.exam.JavaWebExam_ntqlong.repository.UserRepository;
import training.javaweb.exam.JavaWebExam_ntqlong.security.CustomUserDetail;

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

        Pet pet = new Pet();
        pet.setName(request.getName());
        pet.setType(request.getType().getValue());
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
    public PageResponse<PetResponse> findAllPets(String name, String type, int page, int size) {
        int offset = (page - 1) * size;
        int totalElements = petRepository.countPets(name, type);
        List<PetResponse> responses = new ArrayList<>();
        if (totalElements > 0) {
            responses = petRepository.findAll(name, type, size, offset)
                    .stream()
                    .map(this::mapToResponse)
                    .collect(Collectors.toList());

        }
        int totalPages = (int) Math.ceil((double) totalElements / size);
        return new PageResponse<>(responses, page, totalPages, totalElements, size);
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

        pet.setName(request.getName());
        pet.setType(request.getType().getValue());
        pet.setBreed(request.getBreed());
        pet.setAge(request.getAge());
        pet.setWeight(request.getWeight());
        pet.setImageUrl(request.getImageUrl());
        petRepository.update(pet);

        return mapToResponse(pet);
    }

    @Override
    public void deleteById(Long id) {
        Pet pet = petRepository.findById(id)
                .orElseThrow(() -> new NoSuchElementException("Không tìm thấy thú cưng"));

        int recordCount = boardingRecordsRepository.countByPetId(id);
        if (recordCount > 0) {
            throw new IllegalStateException("Không thể xóa. Thú cưng này có " + recordCount + " lịch sử/phiếu gửi trong hệ thống.");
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
