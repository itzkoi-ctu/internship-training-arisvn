package training.javaweb.exam.persistence.mapper;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import training.javaweb.exam.dto.response.TopPetResponse;
import training.javaweb.exam.dto.response.RecentActivityResponse;
import training.javaweb.exam.dto.response.TodayCareNoteResponse;
import training.javaweb.exam.dto.response.TopOwnerResponse;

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

    // === Dashboard (Operational) ===
    long countCheckInsToday();

    long countExpectedCheckOutsToday();

    long countLateCheckOuts();

    List<RecentActivityResponse> getRecentActivities(@Param("limit") int limit);

    List<TodayCareNoteResponse> getTodayCareNotes();

    // === Reports (Analytics) ===
    long countBoardingsByYear(@Param("year") int year);

    Double getAverageLengthOfStay(@Param("year") int year);

    Double getLateReturnRate(@Param("year") int year);

    List<TopOwnerResponse> getTopOwners(@Param("year") int year, @Param("limit") int limit);

    List<TopPetResponse> getTopPets(@Param("year") int year, @Param("limit") int limit);

    List<Map<String, Object>> getPetDistributionByYear(@Param("year") int year);
}
