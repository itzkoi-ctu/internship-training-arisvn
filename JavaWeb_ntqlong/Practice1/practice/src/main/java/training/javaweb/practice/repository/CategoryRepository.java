package training.javaweb.practice.repository;

import org.apache.ibatis.annotations.Param;
import training.javaweb.practice.model.Category;

import java.util.List;

public interface CategoryRepository {

    Category findByCode(String code);

    Category findById(Long id);

    List<Category> findAll();
}
