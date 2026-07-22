package training.javaweb.exam.persistence.repository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import training.javaweb.exam.dto.response.TopPetResponse;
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
}
