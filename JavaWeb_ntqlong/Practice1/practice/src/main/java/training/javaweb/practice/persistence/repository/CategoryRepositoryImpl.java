package training.javaweb.practice.persistence.repository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import training.javaweb.practice.model.Category;
import training.javaweb.practice.persistence.mapper.CategoryMapper;
import training.javaweb.practice.repository.CategoryRepository;

import java.util.List;


@Repository
public class CategoryRepositoryImpl implements CategoryRepository {

    @Autowired
    private CategoryMapper categoryMapper;
    @Override
    public Category findByCode(String code) {
        return categoryMapper.findByCode(code);
    }

    @Override
    public Category findById(Long id) {
        return categoryMapper.findById(id);
    }

    @Override
    public List<Category> findAll() {
        return categoryMapper.findAll();
    }
}
