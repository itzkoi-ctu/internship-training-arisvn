package training.javaweb.exam.JavaWebExam_ntqlong.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import training.javaweb.exam.JavaWebExam_ntqlong.dto.response.DashboardOverviewResponse;
import training.javaweb.exam.JavaWebExam_ntqlong.dto.response.PetDistributionResponse;
import training.javaweb.exam.JavaWebExam_ntqlong.dto.response.RevenueReportResponse;
import training.javaweb.exam.JavaWebExam_ntqlong.dto.response.TopPetResponse;
import training.javaweb.exam.JavaWebExam_ntqlong.repository.ReportRepository;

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
}
