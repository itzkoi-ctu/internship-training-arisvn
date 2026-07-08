package training.javaweb.practice.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import training.javaweb.practice.dto.response.ApiResponse;
import training.javaweb.practice.service.CategoryService;

@RestController
@RequestMapping("${api.prefix}/categories")
public class CategoryController {
    @Autowired
    private CategoryService categoryService;



    @GetMapping("/all")
    public ResponseEntity<ApiResponse> getALlCategories(){
        return ResponseEntity.ok().body(new ApiResponse(HttpStatus.OK.value(), "Get all categories successfully",  categoryService.findAll()));
    }
}
