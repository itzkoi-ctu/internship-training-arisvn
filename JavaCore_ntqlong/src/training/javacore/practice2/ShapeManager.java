package training.javacore.practice2;

import java.util.ArrayList;
import java.util.List;

public class ShapeManager {
	public static void main(String[] args) {
		List<Shape> shapes = List.of(new Circle(5, "Red", 1.0, 3, 4), new Rectangle(4, 6, "Blue", 1.5, 1, 1),
				new Ellipse(3, 2, "Red", 2.0, 0, 5), new Circle(3, "Green", 1.0, 6, 8),
				new Rectangle(5, 5, "Blue", 1.0, 2, 2), new Ellipse(4, 3, "Yellow", 1.5, 4, 3));
		ShapeManager manager = new ShapeManager();
		manager.printDistances(shapes);
		List<Shape> filterList = manager.filterWithinRadius(shapes, 3);
		for (Shape shape : filterList) {
			System.out.println("=== " + shape.getName());
		}

	}

	/**
	 * Prints the area of each shape in the given list.
	 *
	 * @param shapes the list of shapes to print; must not be null
	 */
	private void printAreas(List<Shape> shapes) {
		for (Shape shape : shapes) {
			System.out.println(shape.getName() + ": " + String.format("%.2f", shape.calculateArea()));
		}
	}

	/**
	 * Prints the distance from the origin to each shape in the given list.
	 *
	 * @param shapes the list of shapes to print; must not be null
	 */
	private void printDistances(List<Shape> shapes) {
		for (Shape shape : shapes) {
			System.out.println(shape.getName() + ": " + String.format("%.2f", shape.calculateDistance()));
		}
	}

	private static final double EPSILON = 0.000001;

	/**
	 * Finds the shape with the largest area. If multiple shapes have the same
	 * largest area, the nearest one to the origin is returned.
	 *
	 * @param shapes the list of shapes to search; must not be null or empty
	 * @return the shape with the largest area, or the nearest one if there is a tie
	 * @throws IllegalArgumentException if the shape list is null or empty
	 */
	private Shape findLargestShape(List<Shape> shapes) {
		if (shapes == null || shapes.isEmpty()) {
			throw new IllegalArgumentException("Shape list must not be null or empty.");
		}

		Shape largestShape = shapes.get(0);
		double largestArea = largestShape.calculateArea();
		double nearestDistance = largestShape.calculateDistance();

		for (int i = 1; i < shapes.size(); i++) {
			Shape currentShape = shapes.get(i);
			double currentArea = currentShape.calculateArea();

			if (currentArea > largestArea + EPSILON) {
				largestShape = currentShape;
				largestArea = currentArea;
				nearestDistance = currentShape.calculateDistance();
			} else if (Math.abs(currentArea - largestArea) < EPSILON) {
				double currentDistance = currentShape.calculateDistance();

				if (currentDistance < nearestDistance) {
					largestShape = currentShape;
					nearestDistance = currentDistance;
				}
			}
		}

		return largestShape;
	}

	private int countCircles(List<Shape> shapes) {
		int countShape = 0;
		for (Shape shape : shapes) {
			if (shape instanceof Circle) {
				countShape++;
			}

		}
		return countShape;

	}

	private List<Shape> filterWithinRadius(List<Shape> shapes, double r) {
		List<Shape> shapesWithinRadius = new ArrayList<Shape>();
		for (Shape shape : shapes) {
			if (shape.calculateDistance() <= r + EPSILON) {
				shapesWithinRadius.add(shape);
			}
		}
		return shapesWithinRadius;
	}

}
