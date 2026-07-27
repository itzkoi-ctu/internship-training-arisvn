package training.javaweb.exam.dto.response;

import java.util.List;

public class DashboardResponse {
    private long currentBoardingCount;
    private long checkInsToday;
    private long checkOutsToday;
    private long lateCheckOuts;
    private List<RecentActivityResponse> recentActivities;
    private List<TodayCareNoteResponse> todayCareNotes;

    public DashboardResponse() {
    }

    public DashboardResponse(long currentBoardingCount, long checkInsToday, long checkOutsToday, long lateCheckOuts, List<RecentActivityResponse> recentActivities, List<TodayCareNoteResponse> todayCareNotes) {
        this.currentBoardingCount = currentBoardingCount;
        this.checkInsToday = checkInsToday;
        this.checkOutsToday = checkOutsToday;
        this.lateCheckOuts = lateCheckOuts;
        this.recentActivities = recentActivities;
        this.todayCareNotes = todayCareNotes;
    }

    public long getCurrentBoardingCount() {
        return currentBoardingCount;
    }

    public void setCurrentBoardingCount(long currentBoardingCount) {
        this.currentBoardingCount = currentBoardingCount;
    }

    public long getCheckInsToday() {
        return checkInsToday;
    }

    public void setCheckInsToday(long checkInsToday) {
        this.checkInsToday = checkInsToday;
    }

    public long getCheckOutsToday() {
        return checkOutsToday;
    }

    public void setCheckOutsToday(long checkOutsToday) {
        this.checkOutsToday = checkOutsToday;
    }

    public long getLateCheckOuts() {
        return lateCheckOuts;
    }

    public void setLateCheckOuts(long lateCheckOuts) {
        this.lateCheckOuts = lateCheckOuts;
    }

    public List<RecentActivityResponse> getRecentActivities() {
        return recentActivities;
    }

    public void setRecentActivities(List<RecentActivityResponse> recentActivities) {
        this.recentActivities = recentActivities;
    }

    public List<TodayCareNoteResponse> getTodayCareNotes() {
        return todayCareNotes;
    }

    public void setTodayCareNotes(List<TodayCareNoteResponse> todayCareNotes) {
        this.todayCareNotes = todayCareNotes;
    }
}
