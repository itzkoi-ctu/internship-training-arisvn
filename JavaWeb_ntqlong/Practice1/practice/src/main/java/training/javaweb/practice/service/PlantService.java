package training.javaweb.practice.service;

import jakarta.persistence.EntityExistsException;
import jakarta.persistence.EntityNotFoundException;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.dao.DuplicateKeyException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import training.javaweb.practice.dto.request.PlantCreateRequest;
import training.javaweb.practice.dto.request.PlantUpdateRequest;
import training.javaweb.practice.dto.response.PageResponse;
import training.javaweb.practice.dto.response.PlantResponse;
import training.javaweb.practice.dto.response.PlantStatResponse;
import training.javaweb.practice.mapper.CategoryMapper;
import training.javaweb.practice.mapper.PlantMapper;
import training.javaweb.practice.model.Category;
import training.javaweb.practice.model.Plant;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.Objects;
import java.util.stream.Collectors;


@Service
public class PlantService implements IPlantService {
    private static final Logger log = LoggerFactory.getLogger(PlantService.class);
    private PlantMapper plantMapper;
    private CategoryMapper categoryMapper;

    public PlantService(PlantMapper plantMapper, CategoryMapper categoryMapper) {
        this.plantMapper = plantMapper;
        this.categoryMapper = categoryMapper;
    }

    @Override
    public PlantResponse createdPlant(PlantCreateRequest request) {


        String normalizedCode = null;
        if (request.getCategoryCode() != null) {
            normalizedCode = request.getCategoryCode().trim().toUpperCase();
        }
        Category categoryExists = categoryMapper.findByCode(normalizedCode);
        if (categoryExists == null) {
            throw new EntityNotFoundException("Cannot create plant, category not found " + normalizedCode);
        }


        Plant plant = new Plant(request.getName(), request.getPrice(), request.getQuantity() != null ? request.getQuantity() : 0, request.getPlantedDate(), request.getDescription(), request.getImageUrl(), categoryExists.getId());
        try {
            plantMapper.insert(plant);
        } catch (DuplicateKeyException e) {
            throw new EntityExistsException("Cannot create plant, plant already exists");
        }
        Plant insertedPlant = plantMapper.findById(plant.getId());

        return toResponse(insertedPlant);
    }

    @Override
    public List<PlantResponse> findAllPlants() {
        List<Plant> plants = plantMapper.findAllPlants();
        List<PlantResponse> responses = new ArrayList<>();
        for (Plant p : plants) {
            responses.add(toResponse(p));
        }
        return responses;
    }

    @Override
    public PlantResponse findById(Long id) {
        Plant plant = plantMapper.findById(id);
        if (plant == null) {
            throw new EntityNotFoundException("Plant not found with ID " + id);
        }
        return toResponse(plant);
    }

    @Override
    public PlantResponse findByName(String name) {
        Plant plant = plantMapper.findByName(name);
        if (plant == null) {
            throw new EntityNotFoundException("Plant not found with name " + name);

        }
        return toResponse(plant);
    }

    @Override
    public PlantResponse updatedPlant(String name, PlantUpdateRequest request) {
        Plant existingPlant = plantMapper.findByName(name);
        if (existingPlant == null) {
            throw new EntityNotFoundException("Plant not found with name " + name);
        }

        if (request.getCategoryCode() != null) {
            String normalizedCode = request.getCategoryCode().trim().toUpperCase();
            Category category = categoryMapper.findByCode(normalizedCode);
            if (category == null) {
                throw new EntityNotFoundException("Category not found with code " + normalizedCode);
            }
            existingPlant.setCategoryId(category.getId());
        }

        if (request.getName() != null) existingPlant.setName(request.getName().trim());
        if (request.getPrice() != null) existingPlant.setPrice(request.getPrice());
        if (request.getQuantity() != null) existingPlant.setQuantity(request.getQuantity());
        if (request.getPlantedDate() != null) existingPlant.setPlantedDate(request.getPlantedDate());
        if (request.getDescription() != null) existingPlant.setDescription(request.getDescription());
        if (request.getImageUrl() != null) existingPlant.setImageUrl(request.getImageUrl());
        plantMapper.update(existingPlant);
        return toResponse(existingPlant);
    }

    @Override
    public void deleteByName(String name) {
        int rows = plantMapper.deleteByName(name);
        if (rows == 0) {
            throw new EntityNotFoundException("Cannot delete, plant not found");
        }
    }

    @Override
    public List<PlantResponse> searchPlant(String keyword, String categoryCode) {
        System.out.println(keyword + "=====" + categoryCode);

        List<Plant> response = plantMapper.searchPlants(keyword, categoryCode);

        return response.stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    public List<PlantResponse> sortPlants(String by, String order) {
        String sortDirection = (order != null && order.equalsIgnoreCase("desc") ? "DESC" : "ASC");

        String sortColumn;

        if (by == null) {
            by = "name";
        }

        switch (by.toLowerCase()) {
            case "price":
                sortColumn = "p.price";
                break;
            case "planteddate":

            case "planted_date":
                sortColumn = "p.planted_date";
                break;
            case "name":
            default:
                sortColumn = "p.name";
                break;


        }


        List<Plant> plants = plantMapper.sortPlants(sortColumn, sortDirection);

        return plants.stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    public PlantResponse getMostExpensivePlant() {
        Plant plant = plantMapper.findMostExpensivePlant();

        if (plant == null) {
            throw new EntityNotFoundException("No data in inventory");

        }

        return toResponse(plant);
    }

    @Override
    public BigDecimal getInventoryValue() {
        BigDecimal totalValue = plantMapper.calcTotalInventoryValue();
        return Objects.requireNonNullElse(totalValue, BigDecimal.ZERO);
    }

    @Transactional
    @Override
    public int deleteByCategory(Long categoryId) {

        List<Plant> plantsToDelete = plantMapper.findByCategoryId(categoryId);
        if (plantsToDelete.isEmpty()) {
            throw new EntityNotFoundException("There are no plants belonging to the category.");
        }


        List<Long> plantIds = plantsToDelete.stream()
                .map(Plant::getId)
                .toList();


        return plantMapper.deleteByIds(plantIds);
    }

    @Override
    public PlantStatResponse getPlantStat() {
        PlantStatResponse plantStatResponse = new PlantStatResponse();
        plantStatResponse.setTotalPlants(plantMapper.countTotalPlants());
        plantStatResponse.setCategoryDistribution(plantMapper.countPlantsByCategory());
        plantStatResponse.setNewestPlant(plantMapper.findNewestPlant());
        return plantStatResponse;
    }


    @Transactional
    @Override
    public PlantResponse sellPlant(String name, Integer sellQuantity) {
        if (sellQuantity == null || sellQuantity <= 0) {
            throw new IllegalArgumentException("Quantity must be greater than 0");
        }

        Plant existingPlant = plantMapper.findByName(name);
        if (existingPlant == null) {
            throw new EntityNotFoundException("Plant not found with name " + name);
        }

        Integer currentStock = existingPlant.getQuantity();

        if (sellQuantity > currentStock) {
            throw new IllegalArgumentException("Quantity must be greater than current stock");
        }

        int remainingStock = currentStock - sellQuantity;
        if (remainingStock == 0) {
            plantMapper.deleteById(existingPlant.getId());
            return null;
        }

        existingPlant.setQuantity(remainingStock);


        plantMapper.update(existingPlant);


        return toResponse(plantMapper.findByName(existingPlant.getName()));


    }

    @Override
    public PageResponse<PlantResponse> findFilteredPlants(String keyword, String categoryCode, BigDecimal minPrice, BigDecimal maxPrice, LocalDate fromDate, LocalDate toDate, String sortBy, String order, int page, int limit) {
        if (page < 1) page = 1;
        if (limit < 1) limit = 5;


        int offset = (page - 1) * limit;
        List<Plant> plants = plantMapper.getFilteredPlants(keyword, categoryCode, minPrice, maxPrice, fromDate, toDate, sortBy, order, limit, offset);

        long totalElements = plantMapper.countFilteredPlants(keyword, categoryCode, minPrice, maxPrice, fromDate, toDate);

        int totalPages = (int) Math.ceil((double) totalElements / (double) limit);

        List<PlantResponse> responses = plants.stream()
                .map(this::toResponse)
                .collect(Collectors.toList());

        return new PageResponse<>(responses, totalPages, totalElements);
    }

    private PlantResponse toResponse(Plant plant) {
        PlantResponse response = new PlantResponse();
        Category existsCategory = categoryMapper.findById(plant.getCategoryId());
        if (existsCategory == null) {
            throw new EntityNotFoundException("Category not found with id " + plant.getCategoryId());
        }

        response.setId(plant.getId());
        response.setName(plant.getName());
        response.setPrice(plant.getPrice());
        response.setQuantity(plant.getQuantity());
        response.setDescription(plant.getDescription());
        response.setImageUrl(plant.getImageUrl());
        response.setCreatedAt(plant.getCreatedAt());
        response.setPlantedDate(plant.getPlantedDate());
        response.setCategoryId(
                existsCategory.getId()
        );
        response.setCategoryName(
                existsCategory.getName()
        );

        response.setCategoryCode(
                existsCategory.getCode()
        );


        return response;

    }
}
