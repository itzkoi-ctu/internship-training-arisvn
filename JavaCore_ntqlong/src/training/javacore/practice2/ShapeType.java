package training.javacore.practice2;

public enum ShapeType {
	CIRCLE("Circle"), RECTANGLE("Rectangle"), ELLIPSE("Ellipse");

	private final String displayName;

	private ShapeType(String displayName) {
		this.displayName = displayName;
	}

	protected String getDisplayName() {
		return this.displayName;

	}
}
