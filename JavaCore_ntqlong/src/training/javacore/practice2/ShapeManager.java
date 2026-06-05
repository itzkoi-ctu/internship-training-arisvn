package training.javacore.practice2;

import java.util.List;

public class ShapeManager {
	public static void main(String[] args) {
		List<Shape> shapes = List.of(new Circle(5, "red", 1.0, 3, 4), new Rectangle(4, 6, "Blue", 1.5, 1, 1),
				new Ellipse(3, 2, "Red", 2.0, 0, 5), new Circle(3, "Green", 1.0, 6, 8),
				new Rectangle(5, 5, "Blue", 1.0, 2, 2), new Ellipse(4, 3, "Yellow", 1.5, 4, 3));
		ShapeManager manager = new ShapeManager();
		manager.printAreas(shapes);
		manager.printDistances(shapes);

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
	
	
	
	
	
	

}
