package training.javacore.practice2;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

public class ShapeManager {
	public static void main(String[] args) {
		List<Shape> shapes = List.of(new Circle(5, ShapeColor.RED, 1.0, 3, 4, LocalDate.of(2026, 6, 1)),
				new Rectangle(4, 6, ShapeColor.BLUE, 1.5, 1, 1, LocalDate.of(2026, 6, 2)),
				new Ellipse(3, 2, ShapeColor.RED, 2.0, 0, 5, LocalDate.of(2026, 6, 3)),
				new Circle(3, ShapeColor.GREEN, 1.0, 6, 8, LocalDate.of(2026, 6, 4)),
				new Rectangle(5, 5, ShapeColor.BLUE, 1.0, 2, 2, LocalDate.of(2026, 6, 5)),
				new Ellipse(4, 3, ShapeColor.YELLOW, 1.5, 4, 3, LocalDate.of(2026, 6, 6)));

		ShapeManager manager = new ShapeManager();

		System.out.println("Areas");
		manager.printAreas(shapes);

		System.out.println("\nDistances");
		manager.printDistances(shapes);
		
		System.out.println("\nShape Information");
		for (Shape shape : shapes) {
		    System.out.println(shape);
		}

		System.out.println("\nLargest Shape");
		Shape largestShape = manager.findLargestShape(shapes);
		System.out.println(largestShape.getName() + ": " + String.format("%.2f", largestShape.calculateArea()));

		System.out.print("\nNumber of Circles: ");
		System.out.println(manager.countCircles(shapes));

		System.out.println("\nShapes Within Radius 3");
		List<Shape> filterList = manager.filterWithinRadius(shapes, 3, false);
		for (Shape shape : filterList) {
			System.out.println(shape.getName() + " - " + shape.getColor());
		}
		manager.printShapeReport(shapes);
		
		 System.out.println("\nShapes Created From 2026-06-02 To 2026-06-04");
		    List<Shape> shapesByDate = manager.filterByDateRange(
		            shapes,
		            LocalDate.of(2026, 6, 2),
		            LocalDate.of(2026, 6, 4)
		    );

		    for (Shape shape : shapesByDate) {
		        System.out.println(
		                shape.getName()
		                        + " - "
		                        + shape.getColor()
		                        + " - "
		                        + shape.getCreatedAt()
		        );
		    }
	}

	private static final double EPSILON = 0.000001;

	/**
	 * 3. a) Prints the area of each shape in the given list.
	 *
	 * @param shapes the list of shapes to print; must not be null
	 */
	private void printAreas(List<Shape> shapes) {
		for (Shape shape : shapes) {
			System.out.println(shape.getName() + ": " + String.format("%.2f", shape.calculateArea()));
		}
	}

	/**
	 * 3. b) Prints the distance from the origin to each shape in the given list.
	 *
	 * @param shapes the list of shapes to print; must not be null
	 */
	private void printDistances(List<Shape> shapes) {
		for (Shape shape : shapes) {
			System.out.println(shape.getName() + ": " + String.format("%.2f", shape.calculateDistance()));
		}
	}

	/*
	 * Method findLargestShape cần kiểm tra danh sách trước khi truy cập
	 * shapes.get(0). Nếu list null hoặc rỗng, method sẽ ném
	 * IllegalArgumentException vì không thể xác định shape có diện tích lớn nhất từ
	 * một danh sách không có phần tử. Cách này được chọn thay vì return null để
	 * tránh NullPointerException ở nơi gọi method, và cũng không dùng Optional vì
	 * sẽ làm thay đổi kiểu trả về, không cần thiết trong phạm vi bài này.
	 */
	/**
	 * 3. c) Finds the shape with the largest area. If multiple shapes have the same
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

	/*
	 * 3. d)
	 *
	 */
	private int countCircles(List<Shape> shapes) {

		return counterShapeByType(shapes, ShapeType.CIRCLE);

	}

	/*
	 * 4. j) Em dùng filterByType() trong countShapesByType() vì việc đếm số lượng
	 * shape theo loại thực chất là lọc ra các shape có ShapeType tương ứng rồi lấy
	 * size() của danh sách kết quả. Cách này giúp tái sử dụng logic lọc theo type,
	 * tránh lặp lại điều kiện shape.getType() == type ở nhiều nơi. countCircles()
	 * vẫn được giữ lại để đúng yêu cầu cũ, nhưng bên trong gọi
	 * countShapesByType(shapes, ShapeType.CIRCLE), giúp code tổng quát và dễ mở
	 * rộng hơn.
	 */
	private int counterShapeByType(List<Shape> shapes, ShapeType type) {
		return filterByType(shapes, type).size();

	}

	/*
	 * 3. e)
	 */
	private List<Shape> filterWithinRadius(List<Shape> shapes, double r) {
		List<Shape> shapesWithinRadius = new ArrayList<Shape>();
		for (Shape shape : shapes) {
			if (shape.calculateDistance() <= r + EPSILON) {
				shapesWithinRadius.add(shape);
			}
		}
		return shapesWithinRadius;
	}

	private List<Shape> filterByType(List<Shape> shapes, ShapeType type) {
		if (shapes == null) {
			throw new IllegalArgumentException("Shape list cannot be null");
		}
		if (type == null) {
			throw new IllegalArgumentException("Shape type cannot be null");
		}

		List<Shape> filteredShapeList = new ArrayList<Shape>();

		for (Shape shape : shapes) {
			if (shape.getType() == type) {
				filteredShapeList.add(shape);
			}
		}
		return filteredShapeList;
	}

	/*
	 * 4. h)
	 */
	private List<Shape> filterWithinRadius(List<Shape> shapes, double r, boolean excludeBoundary) {
		List<Shape> shapesWithinRadius = new ArrayList<Shape>();

		for (Shape shape : shapes) {
			double distance = shape.calculateDistance();
			if (excludeBoundary) {
				if (distance < r - EPSILON) {
					shapesWithinRadius.add(shape);
				}
			} else {
				if (shape.calculateDistance() <= r + EPSILON) {
					shapesWithinRadius.add(shape);
				}
			}
		}
		return shapesWithinRadius;
	}

	/*
	 * 4. i) Em chọn reuse filterByType(List<Shape> shapes, ShapeType type) bởi vì
	 * nó giảm việc lập code khi yêu cầu của bài này là thống kê vì
	 * printShapeReport() cần thống kê dữ liệu theo từng loại hình. Khi có danh sách
	 * shape theo từng ShapeType, dễ dàng tính Count bằng size() của List sau khi đã
	 * filter bằng filerByType và tính Avg Area bằng cách cộng dồn diện tích rồi
	 * chia cho số lượng. Các method khác như printAreas(), printDistances(),
	 * findLargestShape() hoặc filterWithinRadius() không phù hợp vì chúng phục vụ
	 * mục đích khác, không hỗ trợ trực tiếp việc nhóm dữ liệu theo loại hình.
	 */
	private void printShapeReport(List<Shape> shapes) {
		if (shapes == null) {
			throw new IllegalArgumentException("Shape list cannot be null");
		}

		System.out.println("Shape Report");
		System.out.printf("%-10s | %-5s | %-8s%n", "Shape", "Count", "Avg Area");

		for (ShapeType type : ShapeType.values()) {
			List<Shape> shapeByTypeList = filterByType(shapes, type);
			if (!(shapeByTypeList.isEmpty())) {
				double totalArea = 0;
				for (Shape shape : shapeByTypeList) {
					totalArea += shape.calculateArea();
				}
				double averageArea = totalArea / shapeByTypeList.size();
				System.out.printf("%-10s | %-5d | %-8.2f%n", type.getDisplayName(), shapeByTypeList.size(),
						averageArea);
			}
		}
	}

	
	/*
	 * 4. k)
	 */
	private List<Shape> filterByDateRange(List<Shape> shapes, LocalDate from, LocalDate to) {
		if (shapes == null) {
			throw new IllegalArgumentException("Shape list cannot be null");
		}

		if (from == null || to == null) {
			throw new IllegalArgumentException("Date range must not be null.");
		}

		if (from.isAfter(to)) {
			throw new IllegalArgumentException("Start date must not be after end date.");
		}

		List<Shape> filterdShapeList = new ArrayList<Shape>();

		for (Shape shape : shapes) {
			LocalDate createdAt = shape.getCreatedAt();

			if (!createdAt.isBefore(from) && !createdAt.isAfter(to)) {
				filterdShapeList.add(shape);
			}

		}
		return filterdShapeList;

	}
	
	
	

}
