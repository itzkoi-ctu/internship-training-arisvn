package training.javaweb.practice.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import training.javaweb.practice.dto.response.CategoryResponse;
import training.javaweb.practice.model.Category;
import training.javaweb.practice.repository.CategoryRepository;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class CategoryService implements ICategoryService{
    @Autowired
    private CategoryRepository categoryRepository;
    @Override
    public List<CategoryResponse> findAll() {

        return categoryRepository.findAll().stream().map(this::toResponse).collect(Collectors.toList());
    }

    private CategoryResponse toResponse(Category category){
        CategoryResponse categoryResponse = new CategoryResponse();
        categoryResponse.setCategoryName(category.getName());
        categoryResponse.setCategoryCode(category.getCode());
        categoryResponse.setDescription(category.getDescription());

        return categoryResponse;
    }
}
