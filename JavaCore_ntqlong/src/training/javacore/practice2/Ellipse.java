package training.javacore.practice2;

import java.time.LocalDate;

public class Ellipse extends Shape {

	private double majorAxis;
	private double minorAxis;

	public Ellipse(double majorAxis, double minorAxis, ShapeColor color, double borderWidth, double x, double y,
			LocalDate createdAt) {
		super(ShapeType.ELLIPSE, color, borderWidth, x, y, createdAt);
		this.majorAxis = majorAxis;
		this.minorAxis = minorAxis;
	}

	@Override
	public ShapeType getType() {
		return ShapeType.ELLIPSE;
	}

	@Override
	public double calculateArea() {
		return Math.PI * majorAxis * minorAxis;
	}

	public double getMajorAxis() {
		return this.majorAxis;
	}

	public double getMinorAxis() {
		return this.minorAxis;
	}
	
	@Override
	public String toString() {
	    return String.format(
	            "%s | majorAxis=%.2f | minorAxis=%.2f",
	            super.toString(),
	            majorAxis,
	            minorAxis
	    );
	}

}
