package training.javaweb.practice.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import training.javaweb.practice.dto.request.UserCreateRequest;
import training.javaweb.practice.dto.response.UserResponse;
import training.javaweb.practice.enums.RoleName;
import training.javaweb.practice.persistence.mapper.RoleMapper;

import training.javaweb.practice.model.Role;
import training.javaweb.practice.model.User;
import training.javaweb.practice.repository.RoleRepository;
import training.javaweb.practice.repository.UserRepository;
import training.javaweb.practice.repository.UserRoleRepository;
import training.javaweb.practice.security.MD5Util;

import java.util.List;
import java.util.NoSuchElementException;
import java.util.Optional;
import java.util.stream.Collectors;


@Service
public class AuthService implements IAuthService {

    @Autowired
    private UserRepository userRepository;
    @Autowired
    private UserRoleRepository userRoleRepository;
    @Autowired
    private RoleRepository roleRepository;


    @Override
    @Transactional
    public UserResponse register(UserCreateRequest request) {
        if (userRepository.existsByUsername(request.getUsername())) {
            throw new IllegalArgumentException("Username already exists");
        }

        User user = new User();
        user.setUsername(request.getUsername());
        user.setPassword(MD5Util.encrypt(request.getPassword()));
        user.setActive(true);
        Role defaultRole = Optional.ofNullable(roleRepository.findByName(RoleName.ROLE_USER.name()))
                .orElseThrow(() -> new NoSuchElementException("Default role not found"));
        userRepository.save(user);
        userRoleRepository.save(user.getId(), defaultRole.getId());
        user.setRoles(List.of(defaultRole));
        return toResponse(userRepository.findByUsername(user.getUsername()));
    }

    @Override
    public UserResponse authenticateUser(Authentication authentication) {
        if (authentication == null || !authentication.isAuthenticated()) {
            throw new BadCredentialsException("Bad credentials");
        }

        List<String> roles = authentication.getAuthorities()
                .stream()
                .map(GrantedAuthority::getAuthority)
                .collect(Collectors.toList());

        return new UserResponse(authentication.getName(), roles);


    }


    private UserResponse toResponse(User user) {
        UserResponse response = new UserResponse();
        response.setId(user.getId());
        response.setUsername(user.getUsername());
        response.setCreatedAt(user.getCreatedAt());
        response.setRoles(user.getRoles()
                .stream()
                .map(Role::getName)
                .toList());
        response.setActive(user.getActive());
        return response;

    }
}
