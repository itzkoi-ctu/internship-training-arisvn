package training.javaweb.exam.JavaWebExam_ntqlong.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import training.javaweb.exam.JavaWebExam_ntqlong.dto.request.OwnerRequest;
import training.javaweb.exam.JavaWebExam_ntqlong.dto.request.UserCreateRequest;
import training.javaweb.exam.JavaWebExam_ntqlong.dto.response.OwnerDetailResponse;
import training.javaweb.exam.JavaWebExam_ntqlong.dto.response.OwnerResponse;
import training.javaweb.exam.JavaWebExam_ntqlong.dto.response.PetResponse;
import training.javaweb.exam.JavaWebExam_ntqlong.enums.Role;
import training.javaweb.exam.JavaWebExam_ntqlong.model.Owner;
import training.javaweb.exam.JavaWebExam_ntqlong.model.User;
import training.javaweb.exam.JavaWebExam_ntqlong.repository.OwnerRepository;
import training.javaweb.exam.JavaWebExam_ntqlong.repository.PetRepository;
import training.javaweb.exam.JavaWebExam_ntqlong.repository.UserRepository;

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
                .orElseThrow(() -> new NoSuchElementException("Không tìm thấy chủ nuôi có id "+ id));

        List<PetResponse> pets= petRepository.findByOwnerId(id).stream()
                .map(pet -> new PetResponse(pet.getId(), pet.getName(), pet.getType(), pet.getAge(), pet.getWeight(), pet.getImageUrl(), pet.getOwnerId()))
                .collect(Collectors.toList());
        return new OwnerDetailResponse(
                owner.getId(), owner.getName(), owner.getPhone(), owner.getAddress(), owner.getEmail(), pets

        );
    }

    @Override
    @Transactional
    public OwnerResponse updateOwner(Long id, OwnerRequest request) {
        Owner owner = ownerRepository.findById(id)
                .orElseThrow(() -> new NoSuchElementException("Không tìm thấy owner với id "+ id));
        if(ownerRepository.existsByPhoneAndNotId(owner.getPhone(), id)){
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
    public List<OwnerResponse> searchOwners(String keyword) {
        if(keyword == null || keyword.isEmpty()){
            throw  new IllegalArgumentException("Từ khóa tìm kiếm không được để trống");
        }
        return ownerRepository.searchByNameOrPhone(keyword).stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public void createCustomerAccount(Long ownerId, UserCreateRequest request) {
        Owner owner = ownerRepository.findById(ownerId)
                .orElseThrow(() ->  new NoSuchElementException("Không tìm thấy chủ nuôi"));
        //them check existsUser


        User user = new User();
        user.setOwnerId(ownerId);
        if(request.getUsername().equals(owner.getPhone())){
            user.setUsername(owner.getPhone());
        }else {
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
                .orElseThrow(() -> new NoSuchElementException("Không tìm thấy owner có id "+ id));

        int petCount = petRepository.countByOwnerId(owner.getId());
        if(petCount > 0){
            throw new IllegalArgumentException("Không thể xóa Owner đang có "+ petCount + " thú cưng trong hệ thống");

        }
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
        return ownerResponse;
    }
}
