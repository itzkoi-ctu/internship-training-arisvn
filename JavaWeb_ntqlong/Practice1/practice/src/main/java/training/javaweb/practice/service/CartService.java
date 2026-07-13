package training.javaweb.practice.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import training.javaweb.practice.dto.request.AddToCartRequest;
import training.javaweb.practice.dto.response.CartItemResponse;
import training.javaweb.practice.dto.response.CartResponse;
import training.javaweb.practice.model.Cart;
import training.javaweb.practice.model.CartItem;
import training.javaweb.practice.model.Plant;
import training.javaweb.practice.persistence.mapper.PlantMapper;
import training.javaweb.practice.repository.CartRepository;
import training.javaweb.practice.repository.PlantRepository;

import java.math.BigDecimal;
import java.util.List;
import java.util.NoSuchElementException;

@Service
public class CartService implements ICartService {
    private static final Logger log = LoggerFactory.getLogger(CartService.class);
    @Autowired
    private CartRepository cartRepository;

    @Autowired
    private PlantRepository plantRepository;


    @Override
    public CartResponse findByUserId(Long userId) {

        Cart cart = cartRepository.findCartByUserId(userId);

        if (cart == null) {
            cart = cartRepository.createCart(userId);
        }

        List<CartItemResponse> items =
                cartRepository.findItemsByCartId(cart.getId());

        int totalItems = items.stream()
                .mapToInt(CartItemResponse::getQuantity)
                .sum();

        double totalPrice = items.stream()
                .mapToDouble(item -> item.getPrice() * item.getQuantity())
                .sum();


        CartResponse cartResponse = new CartResponse();
        cartResponse.setCartId(cart.getId());
        cartResponse.setTotalPrice(totalPrice);
        cartResponse.setTotalItems(totalItems);
        cartResponse.setItems(items);
        return cartResponse;
    }

    @Override
    @Transactional
    public void addItemToCart(Long userId, AddToCartRequest request) {
        Plant plant = plantRepository.findById(request.getPlantId());
        if (plant == null) {
            throw new NoSuchElementException("Plant not found");

        }
        if (plant.getQuantity() < request.getQuantity()) {
            throw new IllegalArgumentException("Invalid quantity");
        }

        Cart cart = cartRepository.findCartByUserId(userId);
        if (cart == null) {
            cart = cartRepository.createCart(userId);
        }

        CartItem existingItem = cartRepository.findByCartIdAndPlantId(cart.getId(), plant.getId());
        if (existingItem != null) {
            int newQuantity = existingItem.getQuantity() + request.getQuantity();
            if (newQuantity > plant.getQuantity()) {
                throw new IllegalArgumentException("Invalid quantity in cart");
            }
            cartRepository.updateQuantity(existingItem.getId(), newQuantity);

        } else {
            CartItem newItem = new CartItem();
            newItem.setCartId(cart.getId());
            newItem.setPlantId(plant.getId());
            newItem.setQuantity(request.getQuantity());
            cartRepository.createCartItem(newItem);
        }
    }

    @Override
    @Transactional
    public void deleteItem(Long userId, Long itemId) {
        CartItem cartItem = cartRepository.findItemByItemId(itemId);
        if (cartItem == null) {
            throw new NoSuchElementException("Item not found");

        }
        Cart cart = cartRepository.findCartByUserId(userId);
        if (cart == null) {
            throw new NoSuchElementException("You dont have permission to delete this cart");
        }

        cartRepository.deleteItemByItemId(itemId);

    }

    @Override
    @Transactional
    public void updateItemQuantity(Long userId, Long itemId, Integer newQuantity) {
        CartItem item = cartRepository.findItemByItemId(itemId);
        log.info(item.toString());
        if (item == null) {
            throw new NoSuchElementException("Item not found");
        }

        Cart cart = cartRepository.findById(item.getCartId());
        log.info(cart.toString());
        if (cart == null || !cart.getUserId().equals(userId)) {
            throw new IllegalArgumentException("You dont have permission to update the cart");

        }

        if (newQuantity <= 0) {
            cartRepository.deleteItemByItemId(itemId);
            return;
        }

        Plant plant = plantRepository.findById(item.getPlantId());

        if (plant.getQuantity() < newQuantity) {
            throw new IllegalArgumentException("Invalid quantity, current quantity in stock " + plant.getQuantity());

        }
        cartRepository.updateQuantity(itemId, newQuantity);
    }

    @Override
    @Transactional(rollbackFor = Exception.class)
    public BigDecimal processCheckout(Long userId) {
        Cart cart = cartRepository.findCartByUserId(userId);
        if (cart == null) throw new NoSuchElementException("Cart not found");

        List<CartItemResponse> items = cartRepository.findItemsByCartId(cart.getId());
        if (items.isEmpty()) throw new NoSuchElementException("Your cart is empty in checkout");

        BigDecimal totalPrice = BigDecimal.ZERO;

        for (CartItemResponse item : items) {
            int updatedRows = plantRepository.deductStock(item.getPlantId(), item.getQuantity());

            if (updatedRows == 0) {
                throw new IllegalArgumentException("Cây '" + item.getPlantName() + "' đã hết hàng hoặc không đủ số lượng.");
            }

            Plant plant = plantRepository.findById(item.getPlantId());
            totalPrice = totalPrice.add(plant.getPrice().multiply(BigDecimal.valueOf(item.getQuantity())));
        }

        cartRepository.deleteItemByCartId(cart.getId());

        return totalPrice;
    }
}
