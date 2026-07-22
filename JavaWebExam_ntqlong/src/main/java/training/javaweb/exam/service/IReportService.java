package training.javaweb.exam.service;

import training.javaweb.exam.dto.response.DashboardOverviewResponse;
import training.javaweb.exam.dto.response.RevenueReportResponse;

import java.util.List;

public interface IReportService {
    DashboardOverviewResponse getOverviewDashboard();

    List<RevenueReportResponse> getRevenueChart(Integer year, String groupBy);
}
