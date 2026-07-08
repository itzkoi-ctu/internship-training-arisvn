package training.javaweb.practice.service;

import training.javaweb.practice.dto.response.CategoryResponse;
import training.javaweb.practice.model.Category;

import java.util.List;

public interface ICategoryService {
    List<CategoryResponse> findAll();
}
