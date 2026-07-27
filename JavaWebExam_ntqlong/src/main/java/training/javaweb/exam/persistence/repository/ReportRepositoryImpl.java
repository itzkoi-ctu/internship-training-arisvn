package training.javaweb.exam.persistence.repository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import training.javaweb.exam.dto.response.TopPetResponse;
import training.javaweb.exam.dto.response.RecentActivityResponse;
import training.javaweb.exam.dto.response.TodayCareNoteResponse;
import training.javaweb.exam.dto.response.TopOwnerResponse;
import training.javaweb.exam.persistence.mapper.ReportMapper;
import training.javaweb.exam.repository.ReportRepository;

import java.util.List;
import java.util.Map;
import java.util.Optional;

@Repository
public class ReportRepositoryImpl implements ReportRepository {
    @Autowired
    private ReportMapper reportMapper;

    @Override
    public long countTotalOwners() {
        return reportMapper.countTotalOwners();
    }

    @Override
    public long countTotalPets() {
        return reportMapper.countTotalPets();
    }

    @Override
    public long countCurrentBoardings() {
        return reportMapper.countCurrentBoardings();
    }

    @Override
    public long countTotalCareNotes() {
        return reportMapper.countTotalCareNotes();
    }

    @Override
    public Long sumTotalRevenue() {
        return reportMapper.sumTotalRevenue();
    }

    @Override
    public Long sumRevenueByYear(int year) {
        return reportMapper.sumRevenueByYear(year);
    }

    @Override
    public List<Map<String, Object>> getPetDistribution() {
        return reportMapper.getPetDistribution();
    }

    @Override
    public Optional<TopPetResponse> getTopBoardingPet() {
        return reportMapper.getTopBoardingPet();
    }

    @Override
    public List<Map<String, Object>> getRevenueReport(int year, String groupBy) {
        return reportMapper.getRevenueReport(year, groupBy);
    }

    @Override
    public long countCheckInsToday() {
        return reportMapper.countCheckInsToday();
    }

    @Override
    public long countExpectedCheckOutsToday() {
        return reportMapper.countExpectedCheckOutsToday();
    }

    @Override
    public long countLateCheckOuts() {
        return reportMapper.countLateCheckOuts();
    }

    @Override
    public List<RecentActivityResponse> getRecentActivities(int limit) {
        return reportMapper.getRecentActivities(limit);
    }

    @Override
    public List<TodayCareNoteResponse> getTodayCareNotes() {
        return reportMapper.getTodayCareNotes();
    }

    @Override
    public long countBoardingsByYear(int year) {
        return reportMapper.countBoardingsByYear(year);
    }

    @Override
    public Double getAverageLengthOfStay(int year) {
        return reportMapper.getAverageLengthOfStay(year);
    }

    @Override
    public Double getLateReturnRate(int year) {
        return reportMapper.getLateReturnRate(year);
    }

    @Override
    public List<TopOwnerResponse> getTopOwners(int year, int limit) {
        return reportMapper.getTopOwners(year, limit);
    }

    @Override
    public List<TopPetResponse> getTopPets(int year, int limit) {
        return reportMapper.getTopPets(year, limit);
    }

    @Override
    public List<Map<String, Object>> getPetDistributionByYear(int year) {
        return reportMapper.getPetDistributionByYear(year);
    }
}
