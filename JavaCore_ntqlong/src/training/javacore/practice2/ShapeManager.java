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
		List<Shape> shapesByDate = manager.filterByDateRange(shapes, LocalDate.of(2026, 6, 2),
				LocalDate.of(2026, 6, 4));

		for (Shape shape : shapesByDate) {
			System.out.println(shape.getName() + " - " + shape.getColor() + " - " + shape.getCreatedAt());
		}
		System.out.println("\nResizable Shapes");

		for (Shape shape : shapes) {
			if (shape instanceof Resizable) {
				Resizable resizableShape = (Resizable) shape;
				Shape resizedShape = resizableShape.resize(2);

				System.out.println("Original: " + shape);
				System.out.println("Resized : " + resizedShape);
			}
		}
	}

	/**
	 * Tolerance value used when comparing double values.
	 */
	private static final double EPSILON = 0.000001;

	/**
	 * 3. a) Prints the area of each shape in the given list.
	 *
	 * @param shapes the list of shapes to print; must not be null
	 */
	private void printAreas(List<Shape> shapes) {
		validateShapeList(shapes);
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
		validateShapeList(shapes);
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
		validateNonEmptyShapeList(shapes);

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

	/**
	 * 3. d) Count the number of circles in the given shape list.
	 * 
	 * @param shapes
	 * @return the number of circles in the list.
	 * 
	 */
	private int countCircles(List<Shape> shapes) {
		validateNonEmptyShapeList(shapes);
		int countShape = 0;
		for (Shape shape : shapes) {
			if (shape instanceof Circle) {
				countShape++;
			}

		}
		return countShape;

	}

	/*
	 * 4. j) - Em dùng filterByType() trong countShapesByType() vì việc đếm số lượng
	 * shape theo loại thực chất là lọc ra các shape có ShapeType tương ứng rồi lấy
	 * size() của danh sách kết quả. Cách này giúp tái sử dụng logic lọc theo type,
	 * tránh lặp lại điều kiện shape.getType() == type ở nhiều nơi. countCircles()
	 * vẫn được giữ lại để đúng yêu cầu cũ, nhưng bên trong gọi
	 * countShapesByType(shapes, ShapeType.CIRCLE), giúp code tổng quát và dễ mở
	 * rộng hơn.
	 * 
	 * - Trace-off: Cách cũ đơn giản và chạy tối ưu hơn 1 chút vì duyệt list rồi đếm
	 * trực tiếp, không tạo thêm method hay list phụ. Tuy nhiên nó đang hard code
	 * cho Circle nên nếu muốn đến Rectangle hay Ellipse thì phải viết thêm method
	 * mới dễ gây lập code
	 * 
	 * Cách mới có thêm method countShapeByType() dùng filterByType().size() nên
	 * code dài hơn 1 chút và filterByType() tạo thêm ArrayList sẽ tốn thêm bộ nhớ
	 * tạm. Nhưng đổi lại code dễ tái sử dụng, dễ mở rộng và phù hợp với thiết kế
	 * Enum ShapeType trước đó.
	 */
	/**
	 * Count the number of shapes that match the given shape type
	 * 
	 * @param shapes the list of shapes to count; must be not null
	 * @param type   the shape type to count; must be not null
	 * @return the number ò shapes matching the given type
	 * @throws IllegalArgumentException if the shape list or shape type is null
	 */
	private int countShapesByType(List<Shape> shapes, ShapeType type) {
		validateNonEmptyShapeList(shapes);
		validateShapeType(type);
		return filterByType(shapes, type).size();

	}

	/**
	 * 3. e) Filter shapes which distance from the origin is less than or equal to
	 * the given radius.
	 * 
	 * @param shapes the list of shapes to filter; must not be null
	 * @param radius the maximum distance from the origin
	 * @return a list of shapes within the given radius, including the boundary
	 * @return
	 */
	private List<Shape> filterWithinRadius(List<Shape> shapes, double radius) {
		validateNonEmptyShapeList(shapes);
		validateRadius(radius);
		List<Shape> shapesWithinRadius = new ArrayList<Shape>();
		for (Shape shape : shapes) {
			if (shape.calculateDistance() <= radius + EPSILON) {
				shapesWithinRadius.add(shape);
			}
		}
		return shapesWithinRadius;
	}

	/**
	 * 
	 * @param shapes the list of shapes to filter; must not be null
	 * @param type   the shape type to filter by; must be not null
	 * @return a list of shape matching the given type
	 * @throws IllegalArgumentException if the shape list or shape type is null
	 */
	private List<Shape> filterByType(List<Shape> shapes, ShapeType type) {
		validateNonEmptyShapeList(shapes);
		validateShapeType(type);

		List<Shape> filteredShapeList = new ArrayList<Shape>();

		for (Shape shape : shapes) {
			if (shape.getType() == type) {
				filteredShapeList.add(shape);
			}
		}
		return filteredShapeList;
	}

	/**
	 * 4. h) Filters shapes by their distance from the origin. the boundary can be
	 * included or excluded depending on the given flag.
	 * 
	 * @param shapes          the list of shapes to filter; must not be null
	 * @param radius          the maximum distance from the origin
	 * @param excludeBoundary true to exclude shapes exactly on the boundary; false
	 *                        to include them
	 * @return a list of shapes within the given radius
	 */
	private List<Shape> filterWithinRadius(List<Shape> shapes, double radius, boolean excludeBoundary) {
		validateNonEmptyShapeList(shapes);
		validateRadius(radius);
		List<Shape> shapesWithinRadius = new ArrayList<Shape>();

		for (Shape shape : shapes) {
			double distance = shape.calculateDistance();
			if (excludeBoundary) {
				if (distance < radius - EPSILON) {
					shapesWithinRadius.add(shape);
				}
			} else {
				if (shape.calculateDistance() <= radius + EPSILON) {
					shapesWithinRadius.add(shape);
				}
			}
		}
		return shapesWithinRadius;
	}

	/*
	 * 4. i) Em chọn reuse filterByType(List<Shape> shapes, ShapeType type) nó giảm
	 * việc lập code khi yêu cầu của bài này là thống kê printShapeReport() cần
	 * thống kê dữ liệu theo từng loại hình. Khi có danh sách shape theo từng
	 * ShapeType, dễ dàng tính Count bằng size() của List sau khi đã filter bằng
	 * filerByType và tính Avg Area bằng cách cộng dồn diện tích rồi chia cho số
	 * lượng. Các method khác như printAreas(), printDistances(), findLargestShape()
	 * hoặc filterWithinRadius() không phù hợp vì chúng phục vụ mục đích khác, không
	 * hỗ trợ trực tiếp việc nhóm dữ liệu theo loại hình.
	 */

	/**
	 * 4. i) Print the report about group shapes by type and display the count and
	 * average area for each type.
	 * 
	 * @param shapes the list of shapes to report; must not be null
	 * @throws IllegalArgumentException if the shape list is null
	 */
	private void printShapeReport(List<Shape> shapes) {
		validateShapeList(shapes);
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

	/**
	 * 4. k) Filter shape created within the given date range.
	 * 
	 * @param shapes the list of shapes to filter; must not be null
	 * @param from   the start date of range; must be not null
	 * @param to     the end date of range; must be not null
	 * @return a list of shapes created within the given date range
	 * @throws IllegalArgumentException if the shape list is null, the date range is
	 *                                  null or the start date is after the end date
	 */
	private List<Shape> filterByDateRange(List<Shape> shapes, LocalDate from, LocalDate to) {
		validateNonEmptyShapeList(shapes);
		validateDateRange(from, to);

		List<Shape> filteredShapeList = new ArrayList<Shape>();

		for (Shape shape : shapes) {
			LocalDate createdAt = shape.getCreatedAt();

			if (!createdAt.isBefore(from) && !createdAt.isAfter(to)) {
				filteredShapeList.add(shape);
			}

		}
		return filteredShapeList;

	}

	/**
	 * Validates that the shape list is not null.
	 *
	 * @param shapes the shape list to validate
	 * @throws IllegalArgumentException if the shape list is null
	 */
	private void validateShapeList(List<Shape> shapes) {
		if (shapes == null) {
			throw new IllegalArgumentException("Shape list must not be null.");
		}
	}

	/**
	 * Validates that the shape list is not null or empty.
	 *
	 * @param shapes the shape list to validate
	 * @throws IllegalArgumentException if the shape list is null or empty
	 */
	private void validateNonEmptyShapeList(List<Shape> shapes) {
		validateShapeList(shapes);

		if (shapes.isEmpty()) {
			throw new IllegalArgumentException("Shape list must not be empty.");
		}
	}

	/**
	 * Validates that the shape type is not null.
	 *
	 * @param type the shape type to validate
	 * @throws IllegalArgumentException if the shape type is null
	 */
	private void validateShapeType(ShapeType type) {
		if (type == null) {
			throw new IllegalArgumentException("Shape type must not be null.");
		}
	}

	/**
	 * Validates that the radius is not negative.
	 *
	 * @param radius the radius to validate
	 * @throws IllegalArgumentException if the radius is negative
	 */
	private void validateRadius(double radius) {
		if (radius < 0) {
			throw new IllegalArgumentException("Radius must not be negative.");
		}
	}

	/**
	 * Validates that the date range is valid.
	 *
	 * @param from the start date
	 * @param to   the end date
	 * @throws IllegalArgumentException if from or to is null, or if from is after
	 *                                  to
	 */
	private void validateDateRange(LocalDate from, LocalDate to) {
		if (from == null || to == null) {
			throw new IllegalArgumentException("Date range must not be null.");
		}

		if (from.isAfter(to)) {
			throw new IllegalArgumentException("Start date must not be after end date.");
		}
	}

}
