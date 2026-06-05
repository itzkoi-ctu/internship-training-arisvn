package training.javacore.practice2;

public enum ShapeColor {
    RED("Red"),
    BLUE("Blue"),
    GREEN("Green"),
    BLACK("Black"),
    WHITE("White"),
    YELLOW("Yellow");

    private final String displayName;

    ShapeColor(String displayName) {
        this.displayName = displayName;
    }

    public String getDisplayName() {
        return this.displayName;
    }
}