package training.javacore.practice2;

public class Ellipse extends Shape {

	private double majorAxis;
	private double minorAxis;

	public Ellipse(double majorAxis, double minorAxis, String color, double borderWidth, double x, double y) {
		super(color, borderWidth, x, y);
		this.majorAxis = majorAxis;
		this.minorAxis = minorAxis;
	}

	@Override
	public String getName() {
		// TODO Auto-generated method stub
		return "Ellipse";
	}

	@Override
	public double calculateArea() {
		// TODO Auto-generated method stub
		return Math.PI * majorAxis * minorAxis;
	}
	
	public double getMajorAxis() {
		return this.majorAxis;
	}
	
	public double getMinorAxis() {
		return this.minorAxis;
	}
	
	

}
