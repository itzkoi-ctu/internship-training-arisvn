package training.javaweb.practice.dto.response;

import java.util.List;

public class PageResponse<T> {
    private List<T> items;
    private int totalPages;
    private long totalElements;

    public PageResponse(List<T> items, int totalPages, long totalElements) {
        this.items = items;
        this.totalPages = totalPages;
        this.totalElements = totalElements;
    }

    public List<T> getItems() {
        return items;
    }

    public void setItems(List<T> items) {
        this.items = items;
    }

    public int getTotalPages() {
        return totalPages;
    }

    public void setTotalPages(int totalPages) {
        this.totalPages = totalPages;
    }

    public long getTotalElements() {
        return totalElements;
    }

    public void setTotalElements(long totalElements) {
        this.totalElements = totalElements;
    }
}
