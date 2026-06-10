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
	 * runtime. The result
	 * of this method is related to recordSale() because recordSale()  stores the
	 * sold quantity by plant name. displaySaleReport() reads saleRecord, finds the
	 * matching plant in plantList by name, and then displays the plant  name,
	 * plant type, and sold quantity.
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
	
	public void findHighestPriceTree() {

		
	}

	
}