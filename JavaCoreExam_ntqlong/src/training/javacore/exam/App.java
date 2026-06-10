package training.javacore.exam;

import java.time.LocalDateTime;

public class App {

	public static void main(String[] args) {
		PlantShop shop = new PlantShop();

		// Dữ liệu mẫu
		LocalDateTime now = LocalDateTime.now();

		shop.addPlant(new SucculentPlant("Sen Đá Hồng", 45000, 20, CareLevel.EASY_CARE, 7, now.minusDays(2)));

		shop.addPlant(new SucculentPlant("Xương Rồng Kim", 30000, 15, CareLevel.EASY_CARE, 14, now.minusDays(10)));

		shop.addPlant(
				new FloweringPlant("Lan Hồ Điệp", 350000, 5, CareLevel.HARD_CARE, FlowerColor.WHITE, now.minusDays(5)));

		shop.addPlant(new FloweringPlant("Hoa Hồng Nhung", 120000, 10, CareLevel.MEDIUM_CARE, FlowerColor.RED,
				now.minusDays(1)));

		shop.addPlant(new FoliagePlant("Trầu Bà Vàng", 55000, 30, CareLevel.EASY_CARE, LeafPattern.GOLDEN_SPOTS,
				now.minusDays(20)));

		shop.addPlant(new FoliagePlant("Lưỡi Hổ", 80000, 12, CareLevel.EASY_CARE, LeafPattern.GOLDEN_STRIPES,
				now.minusDays(3)));

		shop.addPlant(new FoliagePlant("Dương Xỉ Boston", 95000, 8, CareLevel.MEDIUM_CARE, LeafPattern.DARK_GREEN,
				now.minusDays(15)));

		// Ghi nhận một số giao dịch bán
		shop.recordSale("Sen Đá Hồng", 3);
		shop.recordSale("Lan Hồ Điệp", 1);
		shop.recordSale("Trầu Bà Vàng", 5);

		// Demo
		shop.displayAll();
		shop.displaySaleReport();

		// Gọi các method câu 3 ở đây
		Plant mostExpensivePlant = shop.findMostExpensive();

		if (mostExpensivePlant != null) {
			System.out.println("\nCây đắt nhất:");
			System.out.println(mostExpensivePlant.displayInfo());
			shop.displayMostExpensivePlant();
		} else {
			System.out.println("\nDanh sách cây trống.");
		}

		double totalInventoryValue = shop.calculateTotalInventoryValue();

		System.out.println("\nTổng giá trị tồn kho: " + totalInventoryValue);
//		shop.displayEasyCarePlant();
		shop.printSortedPlantListByPrice();
		shop.deletePlantByName("Sen Hồng");
		shop.displayAll();

//		shop.updatePriceByPlantType("Cây Có Hoa", 10.0);

		shop.sellPlant("Lan Hồ Điệp", 2);
		shop.displayAll();
		shop.printTotalInventoryValue();
		shop.displaySaleReport();

	}

}
