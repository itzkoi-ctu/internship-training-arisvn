package training.javaweb.exam.JavaWebExam_ntqlong.persistence.mapper;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import training.javaweb.exam.JavaWebExam_ntqlong.dto.response.TopPetResponse;

import java.util.List;
import java.util.Map;
import java.util.Optional;

@Mapper
public interface ReportMapper {
    long countTotalOwners();

    long countTotalPets();

    long countCurrentBoardings();

    long countTotalCareNotes();

    Long sumTotalRevenue();

    Long sumRevenueByYear(@Param("year") int year);

    List<Map<String, Object>> getPetDistribution();

    Optional<TopPetResponse> getTopBoardingPet();

    List<Map<String, Object>> getRevenueReport(@Param("year") int year, @Param("groupBy") String groupBy);
}
