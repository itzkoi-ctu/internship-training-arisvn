package training.javaweb.practice.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;


@AllArgsConstructor
@NoArgsConstructor
@Data
@Builder
public class PlantResponse {
    private Long id;
    private String name;
    private BigDecimal price;
    private LocalDate plantedDate;
    private String description;
    private String imageUrl;
    private LocalDateTime createdAt;
    private Long categoryId;
    private String categoryName;
}
