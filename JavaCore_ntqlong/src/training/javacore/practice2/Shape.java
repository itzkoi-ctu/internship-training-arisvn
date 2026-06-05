package training.javacore.practice2;

//[A] Shape là abstract bởi vì shape là chỉ đến cái chung chung.
//Ví dụ tạo yêu cầu tạo 1 Shape thì phải biết Shape đó là Shape gì?
//Không chỉ new Shape là xong.
//Mỗi dạng hình có đặc tính chung như có tên, có màu,... 
//Bên cạnh đó cũng có các đặc tính riêng của từng hìng.
//Vì vậy nên định nghĩa 1 abstract Shape để làm lớp cha cho các lớp cụ thể.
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

	public abstract double calculateArea();

	// [B] Vì calculateArea sẽ bị phụ thuộc vào từng loại hình.
	// Mỗi loại hình sẽ được tính theo từng công thức khác nhau.
	// Nên ta cần triển khai riêng biệt cho method calculateArea
	// Còn calculateDistance thì khác
	// Nó tính khoảng các từ điểm (x;y) đến gốc tọa độ O(0;0) luôn chung 1 công
	// thức.
	// Dù là Circle hay Rectangle thì nếu Object có tọa độ (x;y) thì luôn cách tính
	// vẫn giống nhau.
	public double calculateDistance() {

		// [C] Vì hàm calculateDistance ở đây là tính khoảng cách từ tọa độ Object tức
		// (x;y) đến gốc tọa độ O(0;0)
		// Nếu có tham số truyền vào thì ý nghĩa của hàm là tính khoảng cách từ 1 điểm
		// bất kìa đến gốc tọa độ O(0;0)
		// Ví dụ: Shape circle = new Circle("Red", 1.5, 3, 4, 10);
		// circle.calcDistance(); thì tính từ vị trí hiện tại của hình tròn này (3;4)
		// đến (0;0)
		// Còn nếu method có truyền tham số vào circle.calcDistance(10, 20);
		// Lúc này nó tính khoảng cách của điểm (10, 20), không liên quan gì đến tọa độ
		// thật của circle.
		return Math.sqrt(x * x + y * y);
	}

	public String getColor() {
		return this.color;
	}

	public double getBorderWidth() {
		return this.boderWidth;
	}

}
