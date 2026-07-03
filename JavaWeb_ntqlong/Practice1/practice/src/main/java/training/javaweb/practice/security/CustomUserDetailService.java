package training.javaweb.practice.security;

import jakarta.persistence.EntityNotFoundException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Component;
import training.javaweb.practice.dto.response.UserResponse;
import training.javaweb.practice.mapper.UserMapper;
import training.javaweb.practice.model.User;

import java.util.Optional;

@Component
public class CustomUserDetailService implements UserDetailsService {
    @Autowired
    private UserMapper userMapper;


    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {

        User user = Optional.ofNullable(userMapper.findByUsername(username))
                .orElseThrow(() -> new EntityNotFoundException("User not found"));
        System.out.println(user);
        return CustomUserDetail.buildUserDetail(user);
    }
}
