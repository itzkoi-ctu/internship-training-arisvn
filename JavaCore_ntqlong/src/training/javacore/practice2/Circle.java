package training.javacore.practice2;

import java.time.LocalDate;

public class Circle extends Shape implements Resizable {
	private double radius;

	public Circle(double radius, ShapeColor color, double borderWidth, double x, double y, LocalDate createdAt) {
		super(ShapeType.CIRCLE, color, borderWidth, x, y, createdAt);
		this.radius = radius;
	}

	@Override
	public double calculateArea() {
		return Math.PI * radius * radius;
	}

	public double getRadius() {
		return this.radius;
	}

	@Override
	public ShapeType getType() {
		return ShapeType.CIRCLE;
	}

	@Override
	public String toString() {
		return String.format("%s | radius=%.2f", super.toString(), radius);
	}

	@Override
	public Shape resize(double factor) {
		return new Circle(this.radius * factor, this.color, this.borderWidth, this.x, this.y, this.getCreatedAt());

	}

}
