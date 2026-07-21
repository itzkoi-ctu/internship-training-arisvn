package training.javaweb.exam.JavaWebExam_ntqlong.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class PageController {
    @GetMapping("/login")
    public String loginPage() {
        return "forward:/login.html";
    }

    @GetMapping("/manage")
    public String managePage() {
        return "forward:/admin.html";
    }

    @GetMapping("/customer")
    public String customerPage() {
        return "forward:/customer.html";
    }
}
