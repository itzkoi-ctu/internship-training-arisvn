package training.javacore.exam;

import java.time.LocalDateTime;

public class SucculentPlant extends Plant {

	private int waterFrequencyDays;

	public SucculentPlant(String name, double price, int quantity, CareLevel careLevel, int waterRequencyDays,
			LocalDateTime importedDate) {
		super(name, price, quantity, careLevel, importedDate);
		this.waterFrequencyDays = waterRequencyDays;
	}

	public int getWaterFrequencyDays() {
		return waterFrequencyDays;
	}

	@Override
	public String getType() {
		return "Cây Mọng Nước";
	}
	
	@Override
	public String displayInfo() {
		return super.displayInfo() + " | Tưới mỗi "+ waterFrequencyDays + " ngày";
	}

	

}
