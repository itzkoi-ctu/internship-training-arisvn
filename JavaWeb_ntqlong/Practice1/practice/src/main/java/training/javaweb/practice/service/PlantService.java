package training.javaweb.practice.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import training.javaweb.practice.dto.request.PlantCreateRequest;
import training.javaweb.practice.dto.response.PlantResponse;
import training.javaweb.practice.mapper.PlantMapper;
import training.javaweb.practice.model.Category;
import training.javaweb.practice.model.Plant;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class PlantService implements IPlantService {
    private final PlantMapper plantMapper;

    @Override
    public PlantResponse createdPlant(PlantCreateRequest request) {

        Category category = new Category();
        category.setId((request.getCategoryId()));

        Plant plant = Plant.builder()
                .name(request.getName())
                .price(request.getPrice())
                .plantedDate(request.getPlantedDate())
                .description(request.getDescription())
                .imageUrl(request.getImageUrl())
                .category(category)

                .build();
        plantMapper.insert(plant);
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


    private PlantResponse toResponse(Plant plant) {
        return PlantResponse.builder()
                .id(plant.getId())
                .name(plant.getName())
                .price(plant.getPrice())
                .description(plant.getDescription())
                .imageUrl(plant.getImageUrl())
                .plantedDate(plant.getPlantedDate())
                .createdAt(plant.getCreatedAt())
                .categoryId(Optional.ofNullable(plant.getCategory())

                        .map(Category::getId).orElse(null))

                .categoryName(Optional.ofNullable(plant.getCategory())
                        .map(Category::getName).orElse("Undefine category"))
                .build();
    }
}
