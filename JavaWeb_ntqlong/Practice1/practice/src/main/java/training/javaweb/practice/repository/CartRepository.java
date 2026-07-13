package training.javaweb.practice.repository;

import org.apache.ibatis.annotations.Param;
import training.javaweb.practice.dto.response.CartItemResponse;
import training.javaweb.practice.dto.response.CartResponse;
import training.javaweb.practice.model.Cart;
import training.javaweb.practice.model.CartItem;

import java.util.List;


public interface CartRepository {

    List<CartItemResponse> findItemsByCartId(Long carId);

    Cart findCartByUserId(Long userId);

    Cart createCart(Long userId);
    void updateQuantity(Long itemId, Integer quantity);
    void createCartItem(CartItem cartItem);

    CartItem findByCartIdAndPlantId(Long cartId, Long plantId);
    CartItem findItemByItemId(Long itemId);

    Cart findById(Long cartId);
    void deleteItemByItemId(Long itemId);

    void deleteItemByCartId(Long cartId);
}
