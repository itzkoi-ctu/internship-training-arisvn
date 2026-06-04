package training.javacore.practice1;

public class StudentManager {
	private static final int MIN_SCORE = 0;
	private static final int MAX_SCORE = 100;
	private static final int PASSING_SCORE = 60;

	private int[] scoreList = { 85, 92, 78, 65, 90, 55, 88 };

	/**
	 * Calculates the average score from the given score list.
	 *
	 * @param scores the array of student scores
	 * @return the average score
	 * @throws IllegalArgumentException if the score list is null, empty, or
	 *                                  contains an invalid score
	 */
	private double calculateAverage(int[] scores) {
		validateScoreList(scores);

		int total = 0;

		for (int score : scores) {
			validateScore(score);

			total += score;
		}

		return (double) total / scores.length;
	}

	/**
	 * Checks whether a student passes based on the given score. A score is
	 * considered passed if it is greater than or equal to 60.
	 *
	 * @param score the student's score
	 * @return true if the student passes, otherwise false
	 * @throws IllegalArgumentException if the score is outside the range 0 to 100
	 */
	private boolean isPassed(int score) {
		validateScore(score);
		return score >= PASSING_SCORE;
	}

	/**
	 * Counts the number of students who passed from the given score list.
	 *
	 * @param scoreList the array of student scores
	 * @return the number of students with scores greater than or equal to 60
	 * @throws IllegalArgumentException if the score list is null, empty, or
	 *                                  contains an invalid score
	 */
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

	/**
	 * Classifies a score into one of the following groups: Excellent, Good,
	 * Average, Pass, or Fail.
	 *
	 * @param score the student's score
	 * @return the classification result of the score
	 * @throws IllegalArgumentException if the score is outside the range 0 to 100
	 */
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

	/**
	 * Finds the highest score from the given score list.
	 *
	 * @param scoreList the array of student scores
	 * @return the highest score in the list
	 * @throws IllegalArgumentException if the score list is null, empty, or
	 *                                  contains an invalid score
	 */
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

	/**
	 * Finds the lowest score from the given score list.
	 *
	 * @param scoreList the array of student scores
	 * @return the lowest score in the list
	 * @throws IllegalArgumentException if the score list is null, empty, or
	 *                                  contains an invalid score
	 */
	private int findLowestScore(int[] scoreList) {
		validateScoreList(scoreList);
		int lowestScore = scoreList[0];

		for (int score : scoreList) {
			validateScore(score);
			if (score < lowestScore) {
				lowestScore = score;
			}
		}

		return lowestScore;
	}

	/**
	 * Calculates the pass rate from the given score list. The pass rate is
	 * calculated as the percentage of students who passed.
	 *
	 * @param scoreList the array of student scores
	 * @return the pass rate as a percentage
	 * @throws IllegalArgumentException if the score list is null, empty, or
	 *                                  contains an invalid score
	 */
	private double calculatePassRate(int[] scoreList) {
		validateScoreList(scoreList);

		int passed = countPassedStudents(scoreList);

		return (double) passed / scoreList.length * 100;
	}

	/**
	 * Prints a summary of the given score list, including total students, passed
	 * students, failed students, average score, highest score, lowest score, and
	 * pass rate.
	 *
	 * @param scoreList the array of student scores
	 * @throws IllegalArgumentException if the score list is null, empty, or
	 *                                  contains an invalid score
	 */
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

	/**
	 * Prints a score group with its group name and score values.
	 *
	 * @param groupName   the name of the score group
	 * @param groupScores the array containing scores of the group
	 * @param groupCount  the number of valid scores in the group
	 * @throws IllegalArgumentException if the group score list is null or the group
	 *                                  count is invalid
	 */
	private void printScoreGroup(String groupName, int[] groupScores, int groupCount) {
		if (groupScores == null) {
			throw new IllegalArgumentException("Group scores cannot be null.");
		}

		if (groupCount < 0 || groupCount > groupScores.length) {
			throw new IllegalArgumentException("Invalid group count.");
		}

		System.out.print(groupName + " -> [");

		for (int i = 0; i < groupCount; i++) {
			System.out.print(groupScores[i]);

			if (i < groupCount - 1) {
				System.out.print(", ");
			}
		}

		System.out.println("]");
	}

	/**
	 * Prints the classification result of all scores in the given score list.
	 * Scores are grouped into Excellent, Good, Average, Pass, and Fail.
	 *
	 * @param scoreList the array of student scores
	 * @throws IllegalArgumentException if the score list is null, empty, or
	 *                                  contains an invalid score
	 */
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
		if (score < MIN_SCORE || score > MAX_SCORE) {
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
