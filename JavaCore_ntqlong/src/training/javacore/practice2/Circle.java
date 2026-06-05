package training.javacore.practice2;

public class Circle extends Shape{
	private double radius;
	
	public Circle(double radius, String color, double borderWidth, double x, double y) {
		super(color, borderWidth, x, y);
		this.radius = radius;
	}

	@Override
	public String getName() {
		// TODO Auto-generated method stub
		return "Circle";
	}

	@Override
	public double calculateArea() {
		// TODO Auto-generated method stub
		return Math.PI * radius * radius;
	}
	
	public double getRadius() {
		return this.radius;
	}
	
	

}
