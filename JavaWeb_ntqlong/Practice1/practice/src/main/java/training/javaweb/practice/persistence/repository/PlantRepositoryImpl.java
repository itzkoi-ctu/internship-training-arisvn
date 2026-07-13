package training.javaweb.practice.persistence.repository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import training.javaweb.practice.dto.response.CategoryStatResponse;
import training.javaweb.practice.dto.response.PlantResponse;
import training.javaweb.practice.model.Plant;
import training.javaweb.practice.persistence.mapper.PlantMapper;
import training.javaweb.practice.repository.PlantRepository;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Repository
public class PlantRepositoryImpl implements PlantRepository {
    @Autowired
    private PlantMapper plantMapper;

    @Override
    public void save(Plant plant) {
        plantMapper.insert(plant);
    }

    @Override
    public Plant findById(Long id) {
        return plantMapper.findById(id);
    }

    @Override
    public Plant findByName(String name) {
        return plantMapper.findByName(name);
    }

    @Override
    public List<Plant> findAll(int limit, int offset) {
        return plantMapper.findAllPlants(limit, offset);
    }

    @Override
    public void update(Plant plant) {
        plantMapper.update(plant);
    }

    @Override
    public void deleteById(Long id) {
        plantMapper.deleteById(id);
    }

    @Override
    public int deleteByName(String name) {
        return plantMapper.deleteByName(name);
    }



    @Override
    public Plant findMostExpensive() {
        return plantMapper.findMostExpensivePlant();
    }

    @Override
    public BigDecimal calcTotalInventoryValue() {
        return plantMapper.calcTotalInventoryValue();
    }

    @Override
    public List<Plant> findByCategoryId(Long categoryId) {
        return plantMapper.findByCategoryId(categoryId);
    }

    @Override
    public int deleteByIds(List<Long> ids) {
        return plantMapper.deleteByIds(ids);
    }

    @Override
    public int countTotalPlants() {
        return plantMapper.countTotalPlants();
    }

    @Override
    public List<CategoryStatResponse> countPlantsByCategory() {
        return plantMapper.countPlantQuantityByCategory();
    }

    @Override
    public PlantResponse findNewestPlant() {
        return plantMapper.findNewestPlant();
    }

    @Override
    public List<Plant> getFilteredPlants(String keyword, String categoryCode, BigDecimal minPrice, BigDecimal maxPrice, LocalDate fromDate, LocalDate toDate, String sortBy, String order, int limit, int offset) {
        return plantMapper.getFilteredPlants(keyword, categoryCode, minPrice, maxPrice, fromDate, toDate, sortBy, order, limit, offset);
    }

    @Override
    public long countFilteredPlants(String keyword, String categoryCode, BigDecimal minPrice, BigDecimal maxPrice, LocalDate fromDate, LocalDate toDate) {
        return plantMapper.countFilteredPlants(keyword, categoryCode, minPrice, maxPrice, fromDate, toDate);
    }

    @Override
    public int deductStock(Long plantId, Integer quantity) {
        return plantMapper.deductStock(plantId, quantity);
    }
}
