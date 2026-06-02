package training.javacore.practice1;

public class StudentManager {
	  int[] scoreList  = {85, 92, 78, 65, 90, 55, 88};

	    public double calculateAverage(int[] scoreList) {

	        int total = 0;

	        for (int score : scoreList) {
	            
	            total += score;
	        }

	        return (double) total / scoreList.length;
	    }

	    public boolean isPassed(int score) {
	        return score >= 60;
	    }

	    public int countPassedStudents(int[] scoreList) {

	        int count = 0;

	        for (int score : scoreList) {
	            if (isPassed(score)) {
	                count++;
	            }
	        }

	        return count;
	    }

	    public String classifyScore(int score) {

	        String result;

	        if(score < 0 || score >100) {
	        	return "Invalid score";
	        }
	        switch (score / 10) {
	            case 10:
	            case 9:
	                result = "Excellent";
	                break;
	            case 8:
	                result = "Good";
	                break;
	            case 7:
	                result = "Average";
	                break;
	            case 6:
	                result = "Pass";
	                break;
	            default:
	                result = "Fail";
	        }

	        return result;
	    }

	 
	    public void printScoreSummary(int[] scoreList) {



	        System.out.println("Total students: " + scoreList.length);
	        System.out.println("Passed: " + countPassedStudents(scoreList));
	        System.out.println("Failed: " + (scoreList.length-countPassedStudents(scoreList)));
	        System.out.println("Average score: " + String.format("%.2f", calculateAverage(scoreList)));
	    }


	public static void main(String[] args) {
		// TODO Auto-generated method stub
		StudentManager manager = new StudentManager();
		manager.printScoreSummary(manager.scoreList);

	}

}
