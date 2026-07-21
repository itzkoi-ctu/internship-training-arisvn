package training.javaweb.exam.JavaWebExam_ntqlong.service;

import training.javaweb.exam.JavaWebExam_ntqlong.dto.response.DashboardOverviewResponse;
import training.javaweb.exam.JavaWebExam_ntqlong.dto.response.RevenueReportResponse;

import java.util.List;
import java.util.Map;

public interface IReportService {
    DashboardOverviewResponse getOverviewDashboard();

    List<RevenueReportResponse> getRevenueChart(Integer year, String groupBy);
}
