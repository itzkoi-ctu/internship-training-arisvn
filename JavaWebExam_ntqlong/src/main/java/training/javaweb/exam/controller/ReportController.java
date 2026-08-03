package training.javaweb.exam.controller;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import training.javaweb.exam.dto.response.ApiResponse;
import training.javaweb.exam.service.IReportService;

@RestController
@RequestMapping("${api.prefix}/report")
public class ReportController {
    @Autowired
    private IReportService reportService;

    @GetMapping("/overview")
    public ResponseEntity<ApiResponse> getOverviewDashboard() {
        return ResponseEntity.ok(new ApiResponse<>(HttpStatus.OK.value(), "Lấy thông tin tổng quan hệ thống thành công", reportService.getOverviewDashboard()));
    }

    @GetMapping("/revenue")
    public ResponseEntity<ApiResponse> getRevenueChart(
            @RequestParam(required = false) Integer year,
            @RequestParam(defaultValue = "month") String groupBy


    ) {

        return ResponseEntity.ok(new ApiResponse(HttpStatus.OK.value(), "Lấy thông tin doanh thu thành công", reportService.getRevenueChart(year, groupBy)));
    }

    @GetMapping("/dashboard")
    public ResponseEntity<ApiResponse> getDashboard() {
        return ResponseEntity.ok(new ApiResponse<>(HttpStatus.OK.value(), "Lấy dữ liệu dashboard thành công", reportService.getDashboardData()));
    }

    @GetMapping("/reports/overview")
    public ResponseEntity<ApiResponse> getReportsOverview(
            @RequestParam(required = false) Integer year
    ) {
        return ResponseEntity.ok(new ApiResponse<>(HttpStatus.OK.value(), "Lấy báo cáo tổng quan thành công", reportService.getReportsOverview(year)));
    }

    @GetMapping("/ai-summary")
    public ResponseEntity<ApiResponse> getAiSummary(
            @RequestParam(required = false) Integer year,
            @RequestParam(defaultValue = "month") String groupBy
    ) {
        return ResponseEntity.ok(new ApiResponse<>(HttpStatus.OK.value(), "Lấy tóm tắt AI thành công", reportService.generateAiSummary(year, groupBy)));
    }
}
