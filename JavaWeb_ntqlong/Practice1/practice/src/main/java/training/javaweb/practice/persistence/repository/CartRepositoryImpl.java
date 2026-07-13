package training.javaweb.practice.persistence.repository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;
import training.javaweb.practice.dto.response.CartItemResponse;
import training.javaweb.practice.dto.response.CartResponse;
import training.javaweb.practice.model.Cart;
import training.javaweb.practice.model.CartItem;
import training.javaweb.practice.persistence.mapper.CartMapper;
import training.javaweb.practice.repository.CartRepository;

import java.util.List;

@Repository
public class CartRepositoryImpl implements CartRepository {
    @Autowired
    private CartMapper cartMapper;



    @Override
    public List<CartItemResponse> findItemsByCartId(Long carId) {
        return cartMapper.findItemsByCartId(carId);
    }

    @Override
    public Cart findCartByUserId(Long userId) {
        return cartMapper.findCartByUserId(userId);
    }

    @Override
    @Transactional
    public Cart createCart(Long userId) {
         cartMapper.insertCart(userId);

         return cartMapper.findCartByUserId(userId);

    }

    @Override
    public void updateQuantity(Long itemId, Integer quantity) {
         cartMapper.updateQuantity(itemId, quantity);
    }

    @Override
    public void createCartItem(CartItem cartItem) {
        cartMapper.insertItem(cartItem);
    }

    @Override
    public CartItem findByCartIdAndPlantId(Long cartId, Long plantId) {
        return cartMapper.findByCartIdAndPlantId(cartId, plantId);
    }

    @Override
    public CartItem findItemByItemId(Long itemId) {
        return cartMapper.findItemByItemId(itemId);
    }

    @Override
    public Cart findById(Long cartId) {
        return cartMapper.findById(cartId);
    }

    @Override
    public void deleteItemByItemId(Long itemId) {
        cartMapper.deleteItemByItemId(itemId);
    }

    @Override
    public void deleteItemByCartId(Long cartId) {
        cartMapper.deleteItemByCartId(cartId);
    }
}
