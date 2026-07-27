package training.javaweb.exam.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import training.javaweb.exam.dto.response.DashboardOverviewResponse;
import training.javaweb.exam.dto.response.PetDistributionResponse;
import training.javaweb.exam.dto.response.RevenueReportResponse;
import training.javaweb.exam.dto.response.TopPetResponse;
import training.javaweb.exam.dto.response.DashboardResponse;
import training.javaweb.exam.dto.response.RecentActivityResponse;
import training.javaweb.exam.dto.response.TodayCareNoteResponse;
import training.javaweb.exam.dto.response.ReportsOverviewResponse;
import training.javaweb.exam.dto.response.TopOwnerResponse;
import training.javaweb.exam.repository.ReportRepository;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class ReportService implements IReportService {
    private static final Logger log = LoggerFactory.getLogger(ReportService.class);
    @Autowired
    private ReportRepository reportRepository;

    @Override
    public DashboardOverviewResponse getOverviewDashboard() {
        long totalOwners = reportRepository.countTotalOwners();
        long totalPets = reportRepository.countTotalPets();
        long boardingCount = reportRepository.countCurrentBoardings();
        long totalCareNotes = reportRepository.countTotalCareNotes();
        Long totalRev = reportRepository.sumTotalRevenue();
        long totalRevenue = (totalRev != null) ? totalRev : 0;
        TopPetResponse topPet = reportRepository.getTopBoardingPet()
                .orElse(null);

        List<Map<String, Object>> distroData = reportRepository.getPetDistribution();
        List<PetDistributionResponse> petDistributionResponses = new ArrayList<>();

        for (Map<String, Object> row : distroData) {
            String type = (String) row.get("type");
            Long count = ((Number) row.get("count")).longValue();

            double percentage = totalPets == 0 ? 0.0 : Math.round((count * 100.0 / totalPets) * 100.0) / 100.0;
            petDistributionResponses.add(new PetDistributionResponse(type, count, percentage));


        }

        return new DashboardOverviewResponse(
                totalOwners, totalPets, boardingCount,
                totalRevenue, totalCareNotes, topPet, petDistributionResponses
        );


    }

    @Override
    public List<RevenueReportResponse> getRevenueChart(Integer year, String groupBy) {
        if (year == null) {
            year = LocalDate.now().getYear();
        }
        if (!"month".equals(groupBy) && !"quarter".equals(groupBy)) {
            throw new IllegalStateException("Param groupBy chỉ nhận 'month' hoặc 'quarter'");
        }

        int maxPeriod = "month".equals(groupBy) ? 12 : 4;
        Map<Integer, Long> initializedData = new HashMap<>();
        for (int i = 1; i <= maxPeriod; i++) {
            initializedData.put(i, 0L);
        }

        List<Map<String, Object>> dbData = reportRepository.getRevenueReport(year, groupBy);

        for (Map<String, Object> row : dbData) {
            Integer period = ((Number) row.get("period")).intValue();
            Long revenue = ((Number) row.get("totalRevenue")).longValue();
            initializedData.put(period, revenue);
        }
        List<RevenueReportResponse> result = new ArrayList<>();
        for (int i = 1; i <= maxPeriod; i++) {
            result.add(new RevenueReportResponse(i, initializedData.get(i)));
        }
        return result;
    }

    @Override
    public DashboardResponse getDashboardData() {
        long currentBoarding = reportRepository.countCurrentBoardings();
        long checkInsToday = reportRepository.countCheckInsToday();
        long checkOutsToday = reportRepository.countExpectedCheckOutsToday();
        long lateCheckOuts = reportRepository.countLateCheckOuts();
        List<RecentActivityResponse> recentActivities = reportRepository.getRecentActivities(10);
        List<TodayCareNoteResponse> todayCareNotes = reportRepository.getTodayCareNotes();

        DashboardResponse response = new DashboardResponse();
        response.setCurrentBoardingCount(currentBoarding);
        response.setCheckInsToday(checkInsToday);
        response.setCheckOutsToday(checkOutsToday);
        response.setLateCheckOuts(lateCheckOuts);
        response.setRecentActivities(recentActivities);
        response.setTodayCareNotes(todayCareNotes);
        return response;
    }

    @Override
    public ReportsOverviewResponse getReportsOverview(Integer year) {
        if (year == null) {
            year = LocalDate.now().getYear();
        }

        Long totalRev = reportRepository.sumRevenueByYear(year);
        long totalRevenue = (totalRev != null) ? totalRev : 0;
        long totalBoardings = reportRepository.countBoardingsByYear(year);
        Double avgStay = reportRepository.getAverageLengthOfStay(year);
        double averageLengthOfStay = (avgStay != null) ? avgStay : 0.0;
        Double lateRate = reportRepository.getLateReturnRate(year);
        double lateReturnRate = (lateRate != null) ? lateRate : 0.0;

        List<TopOwnerResponse> topOwners = reportRepository.getTopOwners(year, 5);
        List<TopPetResponse> topPets = reportRepository.getTopPets(year, 5);

        // Pet distribution theo năm
        List<Map<String, Object>> distroData = reportRepository.getPetDistributionByYear(year);
        long totalPetsInYear = 0;
        for (Map<String, Object> row : distroData) {
            totalPetsInYear += ((Number) row.get("count")).longValue();
        }
        List<PetDistributionResponse> petDistribution = new ArrayList<>();
        for (Map<String, Object> row : distroData) {
            String type = (String) row.get("type");
            Long count = ((Number) row.get("count")).longValue();
            double percentage = totalPetsInYear == 0 ? 0.0 : Math.round((count * 100.0 / totalPetsInYear) * 100.0) / 100.0;
            petDistribution.add(new PetDistributionResponse(type, count, percentage));
        }

        ReportsOverviewResponse response = new ReportsOverviewResponse();
        response.setTotalRevenue(totalRevenue);
        response.setTotalBoardings(totalBoardings);
        response.setAverageLengthOfStay(Math.round(averageLengthOfStay * 10.0) / 10.0);
        response.setLateReturnRate(Math.round(lateReturnRate * 10.0) / 10.0);
        response.setTopOwners(topOwners);
        response.setTopPets(topPets);
        response.setPetDistribution(petDistribution);
        return response;
    }
}
