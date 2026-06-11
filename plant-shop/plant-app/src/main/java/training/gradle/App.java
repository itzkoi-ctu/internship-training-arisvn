package training.gradle;

import java.time.LocalDateTime;

import training.gradle.model.CareLevel;
import training.gradle.model.FlowerColor;
import training.gradle.model.LeafPattern;
import training.gradle.model.FloweringPlant;
import training.gradle.model.FoliagePlant;
import training.gradle.model.SucculentPlant;
import training.gradle.service.PlantShop;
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

		printSection("3.1 - MOST EXPENSIVE PLANT");
		shop.displayMostExpensivePlant();

		printSection("3.2 - TOTAL INVENTORY VALUE");
		shop.printTotalInventoryValue();

		printSection("3.3 - EASY_CARE PLANTS");
		shop.displayEasyCarePlants();

		printSection("3.4 - SORT PLANTS BY PRICE ASCENDING");
		shop.printSortedPlantListByPrice();

		printSection("CHECK ORIGINAL LIST AFTER SORTING");
		shop.displayAll();

		printSection("3.5 - DELETE PLANT BY NAME");
		shop.deletePlantByName("Lưỡi Hổ");
		shop.displayAll();

		printSection("3.5 - TEST DELETE NOT EXISTING PLANT");
		shop.deletePlantByName("Cây Không Có");

		printSection("3.6 - UPDATE PRICE BY PLANT TYPE");
		shop.updatePriceByPlantType("Cây Có Hoa", 10);

		printSection("PLANT LIST AFTER INCREASING FLOWERING PLANT PRICE BY 10%");
		shop.displayAll();

		printSection("3.7 - SELL PLANT");
		shop.sellPlant("Lan Hồ Điệp", 5);

		printSection("PLANT LIST AFTER SELLING");
		shop.displayAll();

		printSection("SALES REPORT AFTER SELLING MORE PLANTS");
		shop.displaySaleReport();

		printSection("4.1 - INVENTORY BY PLANT TYPE");
		shop.printInventoryByType();

		printSection("4.2 - MOST VALUABLE PLANT TYPE");
		shop.findMostValuableType();

		printSection("4.3 - RECENTLY IMPORTED PLANTS");
		shop.filterRecentPlants(3);

	}

	private static void printSection(String title) {
		System.out.println();
		System.out.println("==================================================");
		System.out.println(title);
		System.out.println("==================================================");
	}

}
