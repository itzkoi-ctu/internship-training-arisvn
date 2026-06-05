package training.javacore.practice2;

import java.time.LocalDate;

/*[A] Shape là abstract bởi vì shape là chỉ đến cái chung chung.
Ví dụ tạo yêu cầu tạo 1 Shape thì phải biết Shape đó là Shape gì?
Không chỉ new Shape là xong.
Mỗi dạng hình có đặc tính chung như có tên, có màu,... 
Bên cạnh đó cũng có các đặc tính riêng của từng hìng.
Vì vậy nên định nghĩa 1 abstract Shape để làm lớp cha cho các lớp cụ thể.
*/
public abstract class Shape {
	/*
	 * Vì màu sắc thường là một tập giá trị cố định. Ví dụ RED, BLUE, GREEN, BLACK,
	 * WHITE, nên có thể thay bằng enum.
	 */
	private ShapeType type;
	protected ShapeColor color;
	protected double borderWidth;
	protected double x;
	protected double y;
	private LocalDate createdAt;

	public Shape(ShapeType type, ShapeColor color, double borderWidth, double x, double y, LocalDate createdAt) {
		this.type = type;
		this.color = color;
		this.borderWidth = borderWidth;
		this.x = x;
		this.y = y;
		this.createdAt = createdAt;

	}

	/*
	 * 4. f) Trong code hiện tại, phần tên loại hình đang được xử lý bằng String
	 * thông qua method getName(), ví dụ "Circle", "Rectangle", "Triangle". Cách này
	 * dễ gây lỗi do nhập sai chính tả hoặc không thống nhất định dạng chuỗi. Vì
	 * danh sách loại hình là tập giá trị cố định, nên có thể thay thế bằng enum
	 * ShapeType. Enum ShapeType giúp giới hạn các loại hình hợp lệ trong chương
	 * trình, bao gồm CIRCLE, RECTANGLE và ELLIPSE. Sau khi refactor, class Shape có
	 * thêm field ShapeType type, còn method getName() sẽ lấy tên hiển thị từ enum
	 * thay vì để từng class con tự trả về String. Cách này giúp code an toàn hơn,
	 * dễ bảo trì hơn và lỗi sai loại hình được phát hiện sớm hơn.
	 */
	public abstract ShapeType getType();

	public String getName() {
		return getType().getDisplayName();
	}

	public abstract double calculateArea();

	/*
	 * [B] Vì calculateArea sẽ bị phụ thuộc vào từng loại hình. Mỗi loại hình sẽ
	 * được tính theo từng công thức khác nhau. Nên ta cần triển khai riêng biệt cho
	 * method calculateArea Còn calculateDistance thì khác Nó tính khoảng các từ
	 * điểm (x;y) đến gốc tọa độ O(0;0) luôn chung 1 công thức. Dù là Circle hay
	 * Rectangle thì nếu Object có tọa độ (x;y) thì luôn cách tính vẫn giống nhau.
	 */
	public double calculateDistance() {

		/*
		 * [C] Vì hàm calculateDistance ở đây là tính khoảng cách từ tọa độ Object tức
		 * (x;y) đến gốc tọa độ O(0;0) Nếu có tham số truyền vào thì ý nghĩa của hàm là
		 * tính khoảng cách từ 1 điểm bất kìa đến gốc tọa độ O(0;0) Ví dụ: Shape circle
		 * = new Circle("Red", 1.5, 3, 4, 10); circle.calcDistance(); thì tính từ vị trí
		 * hiện tại của hình tròn này (3;4) đến (0;0) Còn nếu method có truyền tham số
		 * vào circle.calcDistance(10, 20); Lúc này nó tính khoảng cách của điểm (10,
		 * 20), không liên quan gì đến tọa độ thật của circle.
		 */
		return Math.sqrt(x * x + y * y);
	}

	/*
	 * Em thêm toString() vào abstract class Shape vì tất cả các shape đều có format
	 * in chung gồm tên shape, màu sắc, diện tích và khoảng cách đến gốc tọa độ.
	 * Method này dùng các method đa hình như getName(), calculateArea() và
	 * calculateDistance(), nên khi gọi trên object Circle, Rectangle hoặc Ellipse
	 * thì kết quả vẫn đúng theo từng class con. Sau đó, em override toString() ở
	 * các class con để bổ sung thông tin riêng như radius của Circle, width/height
	 * của Rectangle và majorAxis/minorAxis của Ellipse. Cách này giúp tái sử dụng
	 * format chung từ Shape bằng super.toString(), tránh lặp code và vẫn cho phép
	 * mỗi class con mở rộng thêm.
	 */
	@Override
	public String toString() {
		return String.format("[%s] color=%s | area=%.2f | distance=%.2f", getName(), color.getDisplayName(),
				calculateArea(), calculateDistance());
	}

	public ShapeColor getColor() {
		return this.color;
	}

	public double getBorderWidth() {
		return this.borderWidth;
	}

	public LocalDate getCreatedAt() {
		return this.createdAt;
	}
}
