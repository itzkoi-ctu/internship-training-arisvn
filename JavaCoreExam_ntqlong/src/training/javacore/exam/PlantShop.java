package training.javacore.exam;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * Main class for managing plants in the shop.
 */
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
	 * * [A] Map is used here because we need to store the sold quantity by plant
	 * name. K key is the plant name, and the value is the total quantity sold. If
	 * used a List, recordSale() would have to loop through the list every time to
	 * find the plant and then manually update the sold quantity. A Map is more
	 * suitable because it allows faster and clearer access/update by key.
	 */
	public void recordSale(String plantName, int quantity) {
		saleRecord.put(plantName, saleRecord.getOrDefault(plantName, 0) + quantity);
	}

	/*
	 * * [B] for-each loop is used because we only need to go through all plants and
	 * display their information and we do not need an index, we do not need to
	 * modify elements in the list.
	 * 
	 * plantList.isEmpty() is checked first to handle the case where the list has no
	 * plants. Without this check, the program would still run, but it would only
	 * print an empty title, which makes the output unclear.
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
	 * [C] This method returns Plant instead of void because we need to get the
	 * plant with the highest price. The returned plant can then be used outside the
	 * method, for example to print its information, check its type, or handle other
	 * logic. If the list is empty, the method returns null because there is no
	 * plant to compare. If all plants have the same price, method returns the first
	 * plant in the list because the result is only updated when plant.getPrice() >
	 * result.getPrice().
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
	 * * [D] Total inventory value must be calculated by price quantity because each
	 * plant type may have more than one item in stock. If we only add the price, we
	 * are only calculating the price of one item for each plant type, not the real
	 * total value of the inventory.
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
	 * runtime. The result of this method is related to recordSale() because
	 * recordSale() stores the sold quantity by plant name. displaySaleReport()
	 * reads saleRecord, finds the matching plant in plantList by name, and then
	 * displays the plant name, plant type, and sold quantity.
	 */
	public void displaySaleReport() {
		System.out.println("===== BÁO CÁO BÁN HÀNG =====");

		if (saleRecord.isEmpty()) {
			System.out.println("Chưa có giao dịch nào.");
			return;
		}

		for (Map.Entry<String, Integer> entry : saleRecord.entrySet()) {
			Plant found = null;

			for (Plant plant : plantList) {
				if (plant.getName().equals(entry.getKey())) {
					found = plant;
					break;
				}
			}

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
	protected void displayMostExpensivePlant() {
		Plant highestPlant = findMostExpensive();

		if (highestPlant == null) {
			System.out.println("Danh sách cây trống.");
			return;
		}

		System.out.printf("Tên: %s | Loại: %s | Giá: %.2f%n", highestPlant.getName(), highestPlant.getType(),
				highestPlant.getPrice());
	}

	/*
	 * 3.2
	 */
	protected void printTotalInventoryValue() {
		double totalinventoryValue = calculateTotalInventoryValue();
		System.out.println("Tổng tồn kho: " + String.format("%,.0f", totalinventoryValue) + " đồng");
	}

	private List<Plant> filterByCareLevel(CareLevel careLevel) {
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
	protected void displayEasyCarePlant() {
		List<Plant> easyCarePlants = filterByCareLevel(CareLevel.EASY_CARE);
		if (easyCarePlants.isEmpty()) {
			System.out.println("None plant belong to Easy care group.");
			return;
		}

		for (Plant plant : easyCarePlants) {
			System.out.printf("%s — %s — %.0f%n", plant.getName(), plant.getCareLevel(), plant.getPrice());
		}

	}

	/*
	 * 3.4)
	 */
	protected void printSortedPlantListByPrice() {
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
	protected void deletePlantByName(String name) {
		boolean found = false;
		for (int i = plantList.size() - 1; i >= 0; i--) {
			if (plantList.get(i).getName().equals(name)) {
				plantList.remove(i);
				found = true;
			}
		}
		if (!found) {
			System.out.println("Không tìm thấy cây: ["+name+"]");
		}

	}

	/*
	 * 3.6)
	 */

	protected void updatePriceByPlantType(String type, double change) {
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
					System.out.println("Đã bán hết và xóa khỏi danh sách: [" + name + "]");
				}

				return;
			}
		}

		System.out.println("Không tìm thấy cây: [" + name + "]");
	}
	
	
	
	
	
}