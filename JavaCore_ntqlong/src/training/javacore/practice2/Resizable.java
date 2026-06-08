package training.javacore.practice2;

/*
 * Tạo interface Resizable để tách riêng hành vi resize khỏi abstract class Shape. 
 * Không phải mọi Shape đều bắt buộc phải resize được, nên nếu đưa resize() vào Shape 
 * thì các class như Ellipse cũng phải implement dù yêu cầu không cần. 
 * Trong bài này, chỉ Circle và Rectangle implements Resizable. 
 * Method resize(double factor) trả về một object mới có kích thước đã được scale theo factor, 
 * thay vì sửa trực tiếp object hiện tại.
 *  Cách này giúp bảo toàn object gốc và tránh side effect không mong muốn.
 */
/*
 * Ellipse không implement Resizable không phải vì Ellipse không thể resize về mặt toán học, 
 * mà vì trong context bài này yêu cầu chỉ Circle và Rectangle hỗ trợ hành vi resize. 
 * Việc tách resize() ra interface Resizable giúp tránh ép tất cả Shape đều phải có method resize(). 
 * Nhờ đó, chỉ những class thật sự cần khả năng resize mới implement interface này, 
 * còn Ellipse vẫn là Shape nhưng không phải Resizable.
 */
public interface Resizable {
	public Shape resize(double factor);

}
