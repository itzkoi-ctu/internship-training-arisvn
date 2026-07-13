package training.javaweb.practice.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import training.javaweb.practice.dto.request.AddToCartRequest;
import training.javaweb.practice.dto.request.UpdateCartItemRequest;
import training.javaweb.practice.dto.response.ApiResponse;
import training.javaweb.practice.security.CustomUserDetail;
import training.javaweb.practice.service.ICartService;

@RestController
@RequestMapping("/${api.prefix}/carts")
public class CartController {
    @Autowired
    private ICartService cartService;

    @GetMapping()
    public ResponseEntity<ApiResponse> getCartUser(Authentication authentication) {
        CustomUserDetail customUserDetail = (CustomUserDetail) authentication.getPrincipal();
        assert customUserDetail != null;
        Long userId = customUserDetail.getId();

        return ResponseEntity.ok().body(new ApiResponse(HttpStatus.OK.value(), "Get cart user successfully", cartService.findByUserId(userId)));
    }

    @PostMapping("/add/item")
    public ResponseEntity<ApiResponse> addItemToCart(@RequestBody AddToCartRequest request, Authentication authentication) {

        CustomUserDetail currentUser = (CustomUserDetail) authentication.getPrincipal();
        assert currentUser != null;
        cartService.addItemToCart(currentUser.getId(), request);
        return ResponseEntity.ok().body(new ApiResponse<>(HttpStatus.OK.value(), "Add item to cart successfully"));

    }

    @PutMapping("/update/item/{itemId}")
    public ResponseEntity<ApiResponse> updateQuantity(@PathVariable Long itemId, @RequestBody UpdateCartItemRequest request, Authentication authentication) {
        CustomUserDetail currentUser = (CustomUserDetail) authentication.getPrincipal();
        assert currentUser != null;
        Long userId = currentUser.getId();

        cartService.updateItemQuantity(userId, itemId, request.getQuantity());
        return ResponseEntity.ok().body(new ApiResponse<>(HttpStatus.OK.value(), "Item updated successfully"));
    }

    @DeleteMapping("/delete/item/{itemId}")
    public ResponseEntity<ApiResponse> deleteItem(@PathVariable Long itemId, Authentication authentication) {
        CustomUserDetail currentUser = (CustomUserDetail) authentication.getPrincipal();
        assert currentUser != null;
        Long userId = currentUser.getId();
        cartService.deleteItem(userId, itemId);
        return ResponseEntity.ok().body(new ApiResponse<>(HttpStatus.OK.value(), "Item deleted successfully"));
    }

    @PostMapping("/checkout")
    public ResponseEntity<ApiResponse> checkout(Authentication authentication) {
        CustomUserDetail currentUser = (CustomUserDetail) authentication.getPrincipal();
        assert currentUser != null;
        Long userId = currentUser.getId();
        cartService.processCheckout(userId);
        return ResponseEntity.ok().body(new ApiResponse<>(HttpStatus.OK.value(), "Checkout successfully",  cartService.processCheckout(userId)));
    }


}
