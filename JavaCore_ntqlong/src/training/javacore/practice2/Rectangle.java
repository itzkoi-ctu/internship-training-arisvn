package training.javacore.practice2;

public class Rectangle extends Shape {
	private double width;
	private double height;

	public Rectangle(double width, double height, String color, double borderWidth, double x, double y) {
		super(color, borderWidth, x, y);
		this.width = width;
		this.height = height;
	}

	@Override
	public String getName() {
		// TODO Auto-generated method stub
		return "Recteangle";
	}

	@Override
	public double calculateArea() {
		// TODO Auto-generated method stub
		return width*height;
	}
	
	public double getWidth() {
		return this.width;
	}
	
	public double getHeight() {
		return this.height;
	}
	
	

}
