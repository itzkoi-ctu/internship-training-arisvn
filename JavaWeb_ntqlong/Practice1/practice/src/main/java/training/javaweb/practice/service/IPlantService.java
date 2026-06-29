package training.javaweb.practice.service;

import org.springframework.stereotype.Service;
import training.javaweb.practice.dto.request.PlantCreateRequest;
import training.javaweb.practice.dto.response.PlantResponse;
import training.javaweb.practice.model.Plant;

import java.util.List;

@Service
public interface IPlantService {
    public PlantResponse createdPlant(PlantCreateRequest request);
    public List<PlantResponse> findAllPlants();
}
