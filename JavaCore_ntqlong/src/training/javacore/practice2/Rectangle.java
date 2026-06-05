package training.javacore.practice2;

import java.time.LocalDate;

public class Rectangle extends Shape {
	private double width;
	private double height;

	public Rectangle(double width, double height, ShapeColor color, double borderWidth, double x, double y, LocalDate createdAt) {
		super(ShapeType.RECTANGLE ,color, borderWidth, x, y, createdAt);
		this.width = width;
		this.height = height;
	}

	@Override
	public ShapeType getType() {
		return ShapeType.RECTANGLE;
	}

	@Override
	public double calculateArea() {
		return width*height;
	}
	
	public double getWidth() {
		return this.width;
	}
	
	public double getHeight() {
		return this.height;
	}
	
	@Override
	public String toString() {
	    return String.format(
	            "%s | width=%.2f | height=%.2f",
	            super.toString(),
	            width,
	            height
	    );
	}

}
