package training.javaweb.exam.service;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import training.javaweb.exam.dto.request.LoginRequest;

import java.util.Map;

public interface IAuthService {
    Map<String, String> login(LoginRequest request, HttpServletResponse response);

    Map<String, String> refresh(HttpServletRequest request, HttpServletResponse response);

    void logout(HttpServletResponse response);
}
