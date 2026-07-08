package training.javaweb.practice.controller;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import training.javaweb.practice.dto.request.LoginRequest;
import training.javaweb.practice.dto.request.UserCreateRequest;
import training.javaweb.practice.dto.response.ApiResponse;
import training.javaweb.practice.dto.response.UserResponse;
import training.javaweb.practice.service.IAuthService;

@RestController
@RequestMapping("/${api.prefix}/auth")
public class AuthController {

    @Autowired
    private IAuthService authService;


    @PostMapping("/register")
    public ResponseEntity<ApiResponse> register(@RequestBody @Valid UserCreateRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(new ApiResponse<>(HttpStatus.CREATED.value(), "User created successfully", authService.register(request)));

    }

    @GetMapping("/me")
    public ResponseEntity<ApiResponse> getCurrentUser(Authentication authentication) {
        UserResponse userInfo = authService.authenticateUser(authentication);
        if (userInfo == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }
        return ResponseEntity.ok(new ApiResponse(HttpStatus.OK.value(), "Success", userInfo));
    }


}
