package training.javaweb.exam.JavaWebExam_ntqlong.repository;

import org.apache.ibatis.annotations.Param;
import training.javaweb.exam.JavaWebExam_ntqlong.dto.response.TopPetResponse;

import java.util.List;
import java.util.Map;
import java.util.Optional;

public interface ReportRepository {
    long countTotalOwners();

    long countTotalPets();

    long countCurrentBoardings();

    long countTotalCareNotes();

    Long sumTotalRevenue();

    Long sumRevenueByYear(int year);

    List<Map<String, Object>> getPetDistribution();

    Optional<TopPetResponse> getTopBoardingPet();

    List<Map<String, Object>> getRevenueReport(int year, String groupBy);
}
