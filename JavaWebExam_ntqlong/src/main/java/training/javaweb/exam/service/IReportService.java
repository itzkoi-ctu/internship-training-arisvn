package training.javaweb.exam.service;

import training.javaweb.exam.dto.response.DashboardOverviewResponse;
import training.javaweb.exam.dto.response.RevenueReportResponse;
import training.javaweb.exam.dto.response.DashboardResponse;
import training.javaweb.exam.dto.response.ReportsOverviewResponse;

import java.util.List;

public interface IReportService {
    DashboardOverviewResponse getOverviewDashboard();

    List<RevenueReportResponse> getRevenueChart(Integer year, String groupBy);

    DashboardResponse getDashboardData();

    ReportsOverviewResponse getReportsOverview(Integer year);
}
