package training.javaweb.exam.JavaWebExam_ntqlong.controller;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import training.javaweb.exam.JavaWebExam_ntqlong.dto.response.ApiResponse;
import training.javaweb.exam.JavaWebExam_ntqlong.dto.response.DashboardOverviewResponse;
import training.javaweb.exam.JavaWebExam_ntqlong.service.IReportService;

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
            @RequestParam(defaultValue = "#{T(java.time.LocalDate).now().getYear()}") int year,
            @RequestParam(defaultValue = "month") String period


    ) {
        return ResponseEntity.ok(new ApiResponse(HttpStatus.OK.value(), "Lấy thông tin doanh thu thành công", reportService.getRevenueChart(year, period)));
    }

}
