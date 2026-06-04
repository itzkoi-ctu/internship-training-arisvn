package training.javacore.practice1;

public class StudentManager {
	private int[] scoreList = { 85, 92, 78, 65, 90, 55, 88 };

	private double calculateAverage(int[] scores) {
		validateScoreList(scores);

		int total = 0;

		for (int score : scores) {
			validateScore(score);

			total += score;
		}

		return (double) total / scores.length;
	}

	private boolean isPassed(int score) {
		validateScore(score);
		return score >= 60;
	}

	private int countPassedStudents(int[] scoreList) {
		validateScoreList(scoreList);

		int count = 0;

		for (int score : scoreList) {
			if (isPassed(score)) {
				count++;
			}
		}

		return count;
	}

	private String classifyScore(int score) {
		// [A] Kiểm tra điểm có hợp lệ không trước khi phân loại, tránh giá trị ngoài 0
		// đến 100 đưa vào logic gẫy xử lý sai
		validateScore(score);

		String result;

		// [B] Dùng switch vì điểm đã được chia thành các nhóm cố định bằng score / 10,
		// giúp code dễ đọc hơn if-else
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
		// [C] result là biến lưu kết quả phân loại được gán trong switch.
		// Return một lần ở cuối để dễ đọc, dễ debug hơn, nếu return trực tiếp trong
		// từng case
		// thì sau switch cần xử lý tiếp result thì sẽ rối hơn

		return result;
	}

	private int findHighestScore(int[] scoreList) {
		validateScoreList(scoreList);

		int highestScore = scoreList[0];

		for (int score : scoreList) {
			validateScore(score);
			if (score > highestScore) {
				highestScore = score;
			}
		}

		return highestScore;
	}

	private int findLowestScore(int[] scoreList) {
		validateScoreList(scoreList);
		int lowestScore = scoreList[0];

		for (int score : scoreList) {
			if (score < lowestScore) {
				lowestScore = score;
			}
		}

		return lowestScore;
	}

	private double calculatePassRate(int[] scoreList) {
		validateScoreList(scoreList);

		int passed = countPassedStudents(scoreList);

		return (double) passed / scoreList.length * 100;
	}

	private void printScoreSummary(int[] scoreList) {
		validateScoreList(scoreList);

		int passed = countPassedStudents(scoreList);
		int failed = scoreList.length - passed;
		double average = calculateAverage(scoreList);
		int highestScore = findHighestScore(scoreList);
		int lowestScore = findLowestScore(scoreList);
		double passRate = calculatePassRate(scoreList);

		System.out.println("Total students: " + scoreList.length);
		System.out.println("Passed: " + passed);
		System.out.println("Failed: " + failed);
		System.out.println("Average score: " + String.format("%.2f", average));
		System.out.println("Highest score: " + highestScore);
		System.out.println("Lowest score: " + lowestScore);
		System.out.println("Pass rate: " + String.format("%.2f", passRate) + "%");
	}

	private void printScoreGroup(String groupName, int[] groupScores, int groupCount) {

		System.out.print(groupName + " -> [");
		for (int i = 0; i <= groupCount - 1; i++) {
			System.out.print(groupScores[i]);
			if (i < groupCount - 1) {
				System.out.print(", ");
			}
		}
		System.out.println("]");
	}

	private void printScoreClassification(int[] scoreList) {
		validateScoreList(scoreList);

		int[] excellentScores = new int[scoreList.length];

		int[] goodScores = new int[scoreList.length];
		int[] averageScores = new int[scoreList.length];
		int[] passScores = new int[scoreList.length];

		int[] failScores = new int[scoreList.length];

		int excellentCount = 0;
		int goodCount = 0;
		int averageCount = 0;
		int passCount = 0;
		int failCount = 0;

		for (int score : scoreList) {
			validateScore(score);

			String classification = classifyScore(score);

			if (classification.equals("Excellent")) {
				excellentScores[excellentCount] = score;
				excellentCount++;
			} else if (classification.equals("Good")) {
				goodScores[goodCount] = score;
				goodCount++;
			} else if (classification.equals("Average")) {
				averageScores[averageCount] = score;
				averageCount++;
			} else if (classification.equals("Pass")) {
				passScores[passCount] = score;
				passCount++;

			} else if (classification.equals("Fail")) {
				failScores[failCount] = score;
				failCount++;
			}
		}

		System.out.println("Score classification:");
		printScoreGroup("Excellent", excellentScores, excellentCount);
		printScoreGroup("Good", goodScores, goodCount);
		printScoreGroup("Average", averageScores, averageCount);
		printScoreGroup("Pass", passScores, passCount);
		printScoreGroup("Fail", failScores, failCount);
	}

	private void validateScoreList(int[] scoreList) {
		if (scoreList == null || scoreList.length == 0) {
			throw new IllegalArgumentException("Score list cannot be null or empty.");
		}
	}

	private void validateScore(int score) {
		if (score < 0 || score > 100) {
			throw new IllegalArgumentException("Invalid score.");

		}
	}

	public static void main(String[] args) {

		StudentManager manager = new StudentManager();
		manager.printScoreSummary(manager.scoreList);
		System.out.println("\n");
		manager.printScoreClassification(manager.scoreList);

	}

}
