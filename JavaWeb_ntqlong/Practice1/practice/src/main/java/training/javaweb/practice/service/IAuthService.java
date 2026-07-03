package training.javaweb.practice.service;

import jakarta.servlet.http.HttpServletRequest;
import org.springframework.stereotype.Service;
import training.javaweb.practice.dto.request.LoginRequest;
import training.javaweb.practice.dto.request.UserCreateRequest;
import training.javaweb.practice.dto.response.UserResponse;

@Service
public interface IAuthService {
     UserResponse register(UserCreateRequest request);
     String authenticateUser(LoginRequest loginRequest, HttpServletRequest request);
}
