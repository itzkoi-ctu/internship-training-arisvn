package training.gradle.service;

import training.gradle.model.CareLevel;
import training.gradle.model.FloweringPlant;
import training.gradle.model.Plant;
import training.gradle.model.SucculentPlant;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;

public class PlantShop {
	private List<Plant> plantList;
	private Map<String, Integer> saleRecord;

	public PlantShop() {
		plantList = new ArrayList<>();
		saleRecord = new HashMap<>();
	}

	public void addPlant(Plant plant) {
		plantList.add(plant);
	}

	/*
	 * Use Map because we need to store sales by plant name. Map allows direct
	 * update by key, List requires looping to find the plant before updating. So
	 * Map is suitable for this case
	 */
	public void recordSale(String plantName, int quantity) {
		saleRecord.put(plantName, saleRecord.getOrDefault(plantName, 0) + quantity);
	}

	/*
	 * * [B] for-each loop is used because we only need to go through all plants and
	 * display their information and we do not need an index and do not need to
	 * modify elements.
	 * 
	 * plantList.isEmpty() is checked first to handle the case where the list has no
	 * plants. Without this check, the program would still run, but it would only
	 * print an empty title. So the output unclear.
	 */
	public void displayAll() {
		if (plantList.isEmpty()) {
			System.out.println("Danh sách cây trống.");
			return;
		}

		System.out.println("===== DANH SÁCH CÂY CẢNH =====");

		for (Plant plant : plantList) {
			System.out.println(plant.displayInfo());
		}

		System.out.println("==============================");
	}

	/*
	 * [C] This method returns Plant instead of void because we need to get plant
	 * with the highest price. The returned plant can then be used outside the
	 * method (use for another logic).
	 * 
	 * If the list is empty, the method returns null because there is no plant to
	 * compare.
	 * 
	 * If all plants have same price, method returns the first plant in the list
	 * because the result is only updated when plant.getPrice() > result.getPrice().
	 */
	public Plant findMostExpensive() {
		if (plantList.isEmpty()) {
			return null;
		}

		Plant result = plantList.get(0);

		for (Plant plant : plantList) {
			if (plant.getPrice() > result.getPrice()) {
				result = plant;
			}
		}

		return result;
	}

	/*
	 * [D] Total inventory value must be calculated by price quantity because each
	 * plant type may have more than one item in stock.
	 * 
	 * If we only add the price, it only calculating the price of one item for each
	 * plant type, not the real total value of the inventory.
	 */
	public double calculateTotalInventoryValue() {
		double total = 0;

		for (Plant plant : plantList) {
			total += plant.getPrice() * plant.getQuantity();
		}

		return total;
	}

	/*
	 * [E] instanceof is used to identify the real type of a Plant object at
	 * runtime.
	 * 
	 * Result of this method is related to recordSale() because recordSale() stores
	 * the sold quantity by plant name.
	 * 
	 * displaySaleReport() reads saleRecord, finds the matching plant in plantList
	 * by name, and then displays plant name, plant type, and sold quantity.
	 */
	public void displaySaleReport() {
		System.out.println("===== BÁO CÁO BÁN HÀNG =====");

		if (saleRecord.isEmpty()) {
			System.out.println("Chưa có giao dịch nào.");
			return;
		}

		for (Map.Entry<String, Integer> entry : saleRecord.entrySet()) {
			Plant found = null;

			for (Plant p : plantList) {
				if (p.getName().equals(entry.getKey())) {
					found = p;
					break;
				}
			}

			/*
			 * If found is SucculentPlant -> Cây Mọng Nước Else if found is FloweringPlant
			 * -> Cây Có Hoa Else -> Cây Lá
			 * 
			 * Problem is the final else is too general. When the plant was sold out and
			 * removed from plantList, report could show the wrong plant type, we can check
			 * each subclass explicitly and use "Không xác định" if no matching plant is
			 * found.
			 * 
			 * String type;
			 * 
			 * if (found instanceof SucculentPlant) ... else { type = "Không xác định"; }
			 */
			String type = (found instanceof SucculentPlant) ? "Cây Mọng Nước"
					: (found instanceof FloweringPlant) ? "Cây Có Hoa" : "Cây Lá";
			System.out.printf("%s (%s): đã bán %d cây%n", entry.getKey(), type, entry.getValue());
		}

		System.out.println("============================");
	}

	public List<Plant> getPlantList() {
		return plantList;
	}

	/*
	 * 3.1)
	 */
	public void displayMostExpensivePlant() {
		Plant highestPlant = findMostExpensive();

		if (highestPlant == null) {
			System.out.println("Danh sách cây trống.");
			return;
		}

		System.out.printf("%s, %s, %,.0f đồng", highestPlant.getName(), highestPlant.getType(),
				highestPlant.getPrice());
	}

	/*
	 * 3.2
	 */
	public void printTotalInventoryValue() {
		double totalInventoryValue = calculateTotalInventoryValue();
		System.out.println("Tổng tồn kho: " + String.format(Locale.US, "%,.0f", totalInventoryValue) + " đồng");
	}

	private List<Plant> filterByCareLevel(CareLevel careLevel) {
		validateCareLevel(careLevel);
		List<Plant> result = new ArrayList<>();
		for (Plant plant : plantList) {
			if (plant.getCareLevel() == careLevel) {
				result.add(plant);
			}
		}
		return result;
	}

	/*
	 * 3.3)
	 */
	public void displayEasyCarePlants() {
		List<Plant> easyCarePlants = filterByCareLevel(CareLevel.EASY_CARE);
		if (easyCarePlants.isEmpty()) {
			System.out.println("None plant belong to easy care group.");
			return;
		}

		for (Plant plant : easyCarePlants) {
			System.out.printf("%s — %s — %.0f%n", plant.getName(), plant.getCareLevel(), plant.getPrice());
		}

	}

	/*
	 * 3.4)
	 */
	public void printSortedPlantListByPrice() {
		if (plantList.isEmpty()) {
			throw new IllegalArgumentException("Empty list cannot be sorted");
		}

		List<Plant> sortedList = new ArrayList<>();
		for (Plant plant : plantList) {
			sortedList.add(plant);
		}

		for (int i = 0; i < sortedList.size(); i++) {
			int minIndex = i;
			for (int j = i + 1; j < sortedList.size(); j++) {
				if (sortedList.get(j).getPrice() < sortedList.get(minIndex).getPrice()) {
					minIndex = j;
				}
			}
			Plant temp = sortedList.get(i);
			sortedList.set(i, sortedList.get(minIndex));
			sortedList.set(minIndex, temp);

		}
		for (Plant plant : sortedList) {
			System.out.println(plant.displayInfo());
		}

	}

	/*
	 * 3.5)
	 */
	public void deletePlantByName(String name) {
		validateName(name);
		boolean found = false;
		for (int i = plantList.size() - 1; i >= 0; i--) {
			if (plantList.get(i).getName().equals(name)) {
				plantList.remove(i);
				found = true;
			}
		}
		if (!found) {
			System.out.println("Không tìm thấy cây: " + name);
		}

	}

	/*
	 * 3.6)
	 */

	public void updatePriceByPlantType(String type, double change) {
		validateType(type);
		boolean found = false;
		List<Plant> updatedList = new ArrayList<>();

		for (Plant plant : plantList) {
			if (plant.getType().equals(type)) {

				double newPrice = plant.getPrice() + plant.getPrice() * change / 100;

				plant.setPrice(newPrice);
				updatedList.add(plant);
				found = true;
			}
		}

		if (!found) {
			System.out.println("Không tìm thấy loại cây: " + type);
			return;
		}

		for (Plant plant : updatedList) {
			System.out.println(plant.displayInfo());
		}
	}

	/*
	 * 3.7)
	 */
	public void sellPlant(String name, int quantity) {
		validateName(name);
		validateQuantity(quantity);
		for (int i = 0; i < plantList.size(); i++) {
			Plant plant = plantList.get(i);
			if (plant.getName().equals(name)) {
				if (plant.getQuantity() < quantity) {
					System.out.println("Không đủ hàng");
					return;
				}

				int newQuantity = plant.getQuantity() - quantity;
				plant.setQuantity(newQuantity);
				recordSale(name, quantity);

				if (newQuantity == 0) {
					plantList.remove(i);
					System.out.println("Đã bán hết và xóa khỏi danh sách: " + name);
				}

				return;
			}
		}

		System.out.println("Không tìm thấy cây: " + name);
	}

	/*
	 * 4.1)
	 */
	private Map<String, PlantShop> groupPlantsByType() {
		Map<String, PlantShop> plantsByType = new LinkedHashMap<String, PlantShop>();
		for (Plant plant : plantList) {
			String type = plant.getType();
			if (!(plantsByType.containsKey(type))) {
				plantsByType.put(type, new PlantShop());
			}

			plantsByType.get(type).addPlant(plant);
		}
		return plantsByType;
	}

	public void printInventoryByType() {
		if (plantList.isEmpty()) {
			System.out.println("Plant list must not empty");
			return;
		}

		Map<String, PlantShop> inventoryByType = groupPlantsByType();

		for (Map.Entry<String, PlantShop> entry : inventoryByType.entrySet()) {
			String type = entry.getKey();
			PlantShop groupShop = entry.getValue();

			System.out.println("[" + type + "]");
			for (Plant plant : groupShop.getPlantList()) {
				System.out.printf("- %s | SL: %d | Giá: %s đ\n", plant.getName(), plant.getQuantity(),
						String.format("%,.0f", plant.getPrice()));
			}
			System.out.println("Tổng nhóm: "
					+ String.format(Locale.US, "%,.0f", groupShop.calculateTotalInventoryValue()) + " đồng");
		}
	}

	/*
	 * 4.2)
	 */

	public void findMostValuableType() {
		if (plantList.isEmpty()) {
			System.out.println("Danh sách cây trống.");
			return;
		}

		Map<String, PlantShop> plantsByType = groupPlantsByType();
		String mostValuableType = null;
		double highestValue = 0;
		for (Map.Entry<String, PlantShop> entry : plantsByType.entrySet()) {
			double totalValue = entry.getValue().calculateTotalInventoryValue();

			if (mostValuableType == null || totalValue > highestValue) {
				mostValuableType = entry.getKey();
				highestValue = totalValue;

			}

		}
		System.out.println("Loại cây hiệu quả nhất: " + mostValuableType);
		System.out.println("Tổng giá trị: " + String.format(Locale.US, "%,.0f", highestValue) + " đồng");

	}

	/*
	 * 4.3)
	 */
	public void filterRecentPlants(int days) {
		validateDays(days);
		List<Plant> filteredPlants = new ArrayList<Plant>();
		LocalDate today = LocalDate.now();
		LocalDate fromDate = today.minusDays(days - 1);

		for (Plant plant : plantList) {
			LocalDate importedDate = plant.getImportedDate().toLocalDate();
			if (!importedDate.isAfter(today) && !importedDate.isBefore(fromDate)) {
				filteredPlants.add(plant);
			}

		}
		if (filteredPlants.isEmpty()) {
			System.out.println("Không có cây nào được nhập trong " + days + " ngày qua.");
			return;
		}

		DateTimeFormatter formatter = DateTimeFormatter.ofPattern("dd/MM/yyyy HH:mm");

		for (Plant plant : filteredPlants) {
			System.out.println("- " + plant.getName() + " | Loại: " + plant.getType() + " | Nhập: "
					+ plant.getImportedDate().format(formatter));
		}

	}

	private void validateName(String name) {
		if (name == null || name.isBlank()) {
			throw new IllegalArgumentException("Name must not be blank");
		}
	}

	private void validateType(String type) {
		if (type == null || type.isBlank()) {
			throw new IllegalArgumentException("Type must not be blank");
		}
	}

	private void validateQuantity(int quantity) {
		if (quantity <= 0) {
			throw new IllegalArgumentException("Quantity must be greater than 0");
		}
	}

	private void validateDays(int days) {
		if (days <= 0) {
			throw new IllegalArgumentException("Days must be greater than 0");
		}
	}

	private void validateCareLevel(CareLevel careLevel) {
		if (careLevel == null) {
			throw new IllegalArgumentException("Care level must not be null");
		}
	}

}
