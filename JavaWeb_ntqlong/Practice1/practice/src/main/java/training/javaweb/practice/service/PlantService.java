package training.javaweb.practice.service;

import jakarta.persistence.EntityExistsException;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.dao.DuplicateKeyException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import training.javaweb.practice.dto.request.PlantCreateRequest;
import training.javaweb.practice.dto.request.PlantUpdateRequest;
import training.javaweb.practice.dto.response.PlantResponse;
import training.javaweb.practice.dto.response.PlantStatResponse;
import training.javaweb.practice.mapper.CategoryMapper;
import training.javaweb.practice.mapper.PlantMapper;
import training.javaweb.practice.model.Category;
import training.javaweb.practice.model.Plant;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import java.util.Objects;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class PlantService implements IPlantService {
    private PlantMapper plantMapper;
    private CategoryMapper categoryMapper;

    public PlantService(PlantMapper plantMapper, CategoryMapper categoryMapper) {
        this.plantMapper = plantMapper;
        this.categoryMapper = categoryMapper;
    }

    @Override
    public PlantResponse createdPlant(PlantCreateRequest request) {

        boolean categoryExists = categoryMapper.existsById(request.getCategoryId());
        if (!categoryExists) {
            throw new EntityNotFoundException("Cannot create plant, category not found");
        }

        Category category = new Category();
        category.setId((request.getCategoryId()));

        Plant plant = new Plant(request.getName(), request.getPrice(), request.getQuantity(), request.getPlantedDate(), request.getDescription(), request.getImageUrl(), category);
        try{
            plantMapper.insert(plant);
        }catch (DuplicateKeyException e){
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
        int rows = plantMapper.update(name, request);
        if (rows == 0) {
            throw new EntityNotFoundException("Plant not found with name " + name);

        }

        Plant response = plantMapper.findByName(name);
        return toResponse(response);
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
        System.out.println(keyword + "====="+ categoryCode);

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

        PlantUpdateRequest updatedPlant = new PlantUpdateRequest();
        updatedPlant.setName(existingPlant.getName());
        updatedPlant.setQuantity(remainingStock);

        plantMapper.update(updatedPlant.getName(), updatedPlant);


        return toResponse(plantMapper.findByName(existingPlant.getName()));


    }

    private PlantResponse toResponse(Plant plant) {
        PlantResponse response = new PlantResponse();

        response.setId(plant.getId());
        response.setName(plant.getName());
        response.setPrice(plant.getPrice());
        response.setQuantity(plant.getQuantity());
        response.setDescription(plant.getDescription());
        response.setImageUrl(plant.getImageUrl());
        response.setCreatedAt(plant.getCreatedAt());
        response.setPlantedDate(plant.getPlantedDate());
        response.setCategoryId(
                Optional.ofNullable(plant.getCategory())
                        .map(Category::getId)
                        .orElse(null)
        );
        response.setCategoryName(
                Optional.ofNullable(plant.getCategory())
                        .map(Category::getName)
                        .orElse(null)
        );

        response.setCategoryCode(
                Optional.ofNullable(plant.getCategory())
                        .map(Category::getCode)
                        .orElse(null)
        );


        return response;

    }
}
