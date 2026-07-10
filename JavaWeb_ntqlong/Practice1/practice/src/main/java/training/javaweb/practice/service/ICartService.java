package training.javaweb.practice.service;

import training.javaweb.practice.dto.request.AddToCartRequest;
import training.javaweb.practice.dto.response.CartResponse;
import training.javaweb.practice.model.Cart;

public interface ICartService {
    CartResponse findByUserId(Long userId);

    void addItemToCart(Long userId,AddToCartRequest request);

    void deleteItem(Long userId,Long itemId);

    void updateItemQuantity(Long userId, Long itemId, Integer quantity);
}
