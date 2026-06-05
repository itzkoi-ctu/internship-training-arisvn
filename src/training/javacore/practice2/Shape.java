package training.javacore.practice2;

public abstract class Shape {
	protected String color;
	protected double boderWidth;
	protected double x;
	protected double y;
	
	public Shape(String color, double borderWidth, double x, double y) {
		this.color = color;
		this.boderWidth = borderWidth;
		this.x = x;
		this.y = y;
	
	}
	
	public abstract String getName();
	
	public abstract double CalculateArea();
	
	public double calculateDistance() {
		return Math.sqrt(x*x + y*y);
	}
	
	public String getColor() {
		return this.color;
	}
	
	public double getBorderWidth() {
		return this.boderWidth;
	}
	
	

}
