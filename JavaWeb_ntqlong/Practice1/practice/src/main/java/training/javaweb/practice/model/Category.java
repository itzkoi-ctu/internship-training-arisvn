package training.javaweb.practice.model;

import lombok.Data;

import java.time.LocalDateTime;


@Data
public class Category {
    private Long id;
    private String name;
    private String code;
    private String description;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

}
