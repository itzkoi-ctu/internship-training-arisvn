package training.javaweb.practice.service;

import jakarta.persistence.EntityExistsException;
import jakarta.persistence.EntityNotFoundException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpSession;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContext;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.context.HttpSessionSecurityContextRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import training.javaweb.practice.dto.request.LoginRequest;
import training.javaweb.practice.dto.request.UserCreateRequest;
import training.javaweb.practice.dto.response.UserResponse;
import training.javaweb.practice.enums.RoleName;
import training.javaweb.practice.mapper.RoleMapper;
import training.javaweb.practice.mapper.UserMapper;
import training.javaweb.practice.mapper.UserRoleMapper;
import training.javaweb.practice.model.Role;
import training.javaweb.practice.model.User;
import training.javaweb.practice.security.MD5Util;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;


@Service
public class AuthService implements IAuthService {

    @Autowired
    private UserMapper userMapper;
    @Autowired
    private UserRoleMapper userRoleMapper;
    @Autowired
    private RoleMapper roleMapper;
    @Autowired
    private AuthenticationManager authenticationManager;
    @Override
    @Transactional
    public UserResponse register(UserCreateRequest request) {
        if (userMapper.existsByUsername(request.getUsername())) {
            throw new EntityExistsException("Username already exists");
        }

        User user = new User();
        user.setUsername(request.getUsername());
        user.setPassword(MD5Util.encrypt(request.getPassword()));
        user.setActive(true);
        Role defaultRole = Optional.ofNullable(roleMapper.findByName(RoleName.ROLE_USER.name()))
                .orElseThrow(() -> new EntityNotFoundException("Default role not found"));
        userMapper.insert(user);
        userRoleMapper.insert(user.getId(), defaultRole.getId());
        user.setRoles(List.of(defaultRole));
        return toResponse(user);
    }

    @Override
    public String authenticateUser(LoginRequest loginRequest, HttpServletRequest request) {
        Authentication authentication =
                authenticationManager.authenticate(
                        new UsernamePasswordAuthenticationToken(loginRequest.getUsername(), loginRequest.getPassword())
                );
        SecurityContext context = SecurityContextHolder.createEmptyContext();
        context.setAuthentication(authentication);
        SecurityContextHolder.setContext(context);
        HttpSession session = request.getSession();
        session.setAttribute(
                HttpSessionSecurityContextRepository.SPRING_SECURITY_CONTEXT_KEY,context
        );

        return "Valid";



    }


    private UserResponse toResponse(User user){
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
