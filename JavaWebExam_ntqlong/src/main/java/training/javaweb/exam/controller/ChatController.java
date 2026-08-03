package training.javaweb.exam.controller;

import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import training.javaweb.exam.dto.request.ChatRequest;
import training.javaweb.exam.dto.response.ApiResponse;
import training.javaweb.exam.service.ChatService;

@RestController
@RequestMapping("${api.prefix}/chat")
public class ChatController {

    @Autowired
    private ChatService chatService;

    @PostMapping("/customer")
    public ResponseEntity<ApiResponse> chat(
            Authentication authentication,
            @RequestBody @Valid ChatRequest request) {
        return ResponseEntity.ok(new ApiResponse<>(HttpStatus.OK.value(), "OK", chatService.chat(authentication, request.getMessage())));
    }

    @PostMapping("/admin")
    public ResponseEntity<ApiResponse> chatAdmin(
            Authentication authentication,
            @RequestBody @Valid ChatRequest request) {
        return ResponseEntity.ok(new ApiResponse<>(HttpStatus.OK.value(), "OK", chatService.chatAdmin(request.getMessage())));
    }
}
