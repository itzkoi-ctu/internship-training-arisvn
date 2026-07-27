package training.javaweb.exam.repository;

import training.javaweb.exam.dto.response.TopPetResponse;
import training.javaweb.exam.dto.response.RecentActivityResponse;
import training.javaweb.exam.dto.response.TodayCareNoteResponse;
import training.javaweb.exam.dto.response.TopOwnerResponse;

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

    // Dashboard
    long countCheckInsToday();

    long countExpectedCheckOutsToday();

    long countLateCheckOuts();

    List<RecentActivityResponse> getRecentActivities(int limit);

    List<TodayCareNoteResponse> getTodayCareNotes();

    // Reports
    long countBoardingsByYear(int year);

    Double getAverageLengthOfStay(int year);

    Double getLateReturnRate(int year);

    List<TopOwnerResponse> getTopOwners(int year, int limit);

    List<TopPetResponse> getTopPets(int year, int limit);

    List<Map<String, Object>> getPetDistributionByYear(int year);
}
