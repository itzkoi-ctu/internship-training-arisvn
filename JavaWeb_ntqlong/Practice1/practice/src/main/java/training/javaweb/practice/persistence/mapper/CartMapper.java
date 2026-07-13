package training.javaweb.practice.persistence.mapper;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import training.javaweb.practice.dto.response.CartItemResponse;
import training.javaweb.practice.model.Cart;
import training.javaweb.practice.model.CartItem;

import java.util.List;

@Mapper
public interface CartMapper {


    Cart findCartByUserId(Long userId);

    List<CartItemResponse> findItemsByCartId(Long id);

    CartItem findByCartIdAndPlantId(@Param("cartId") Long cartId, @Param("plantId") Long plantId);

    void insertCart(Long userId);

    void insertItem( CartItem item);

    void updateQuantity(@Param("itemId") Long itemId, @Param("quantity") Integer quantity);
    CartItem findItemByItemId(@Param("itemId")  Long itemId);
    Cart findById(@Param("id") Long id);
    void deleteItemByItemId(@Param("itemId") Long itemId);
    void deleteItemByCartId(@Param("cartId") Long cartId);
}
