package training.javacore.exam;

import java.time.LocalDateTime;

public class FloweringPlant extends Plant {
	private FlowerColor flowerColor;

	public FloweringPlant(String name, double price, int quantity, CareLevel careLevel, FlowerColor flowerColor,
			LocalDateTime importedDate) {
		super(name, price, quantity, careLevel, importedDate);
		this.flowerColor = flowerColor;
	}

	public FlowerColor getFlowerColor() {
		return flowerColor;
	}

	@Override
	public String getType() {
		return "Cây Có Hoa";
	}

	@Override
	public String displayInfo() {
		return super.displayInfo() + " | Màu hoa: " + flowerColor;
	}

}
