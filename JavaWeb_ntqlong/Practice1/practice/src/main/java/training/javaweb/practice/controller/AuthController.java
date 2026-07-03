package training.javaweb.practice.controller;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import training.javaweb.practice.dto.request.LoginRequest;
import training.javaweb.practice.dto.request.UserCreateRequest;
import training.javaweb.practice.dto.response.ApiResponse;
import training.javaweb.practice.service.IAuthService;

@RestController
@RequestMapping("/${api.prefix}/auth")
public class AuthController {

    @Autowired
    private IAuthService authService;


    @PostMapping("/register")
    public ResponseEntity<ApiResponse> register(@RequestBody @Valid UserCreateRequest request){
        return ResponseEntity.status(HttpStatus.CREATED).body(new ApiResponse<>(HttpStatus.CREATED.value(), "User created successfully", authService.register(request)));

    }
//    @PostMapping("/login")
//    public ResponseEntity<ApiResponse> login(@RequestBody @Valid LoginRequest loginRequest, HttpServletRequest request){
//        return ResponseEntity.status(HttpStatus.OK).body(new ApiResponse<>(HttpStatus.OK.value(), "Login successfully",authService.authenticateUser(loginRequest, request)));
//    }
}
