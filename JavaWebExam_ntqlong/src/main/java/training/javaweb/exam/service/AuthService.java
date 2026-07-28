package training.javaweb.exam.service;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;
import training.javaweb.exam.dto.request.LoginRequest;
import training.javaweb.exam.security.CustomUserDetail;
import training.javaweb.exam.security.CustomUserDetailService;
import training.javaweb.exam.security.JwtUtils;
import training.javaweb.exam.utils.CookieUtils;

import java.util.Map;

@Service
public class AuthService implements IAuthService {
    @Autowired
    private AuthenticationManager authenticationManager;
    @Autowired
    private JwtUtils jwtUtils;
    @Autowired
    private CookieUtils cookieUtils;
    @Autowired
    private CustomUserDetailService customUserDetailService;

    @Value("${auth.token.refreshExpirationInMils}")
    private Long refreshTokenExpirationTime;


    @Override
    public Map<String, String> login(LoginRequest request, HttpServletResponse response) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getUsername(), request.getPassword())
        );

        CustomUserDetail userDetail = (CustomUserDetail) authentication.getPrincipal();


        String accessToken = jwtUtils.generateAccessTokenForUser(authentication);
        String refreshToken = jwtUtils.generateRefreshToken(request.getUsername());
        cookieUtils.addRefreshTokenCookie(response, refreshToken, refreshTokenExpirationTime);
        return Map.of("accessToken", accessToken);
    }

    @Override
    public Map<String, String> refresh(HttpServletRequest request, HttpServletResponse response) {
        String refreshToken = cookieUtils.getRefreshTokenFromCookies(request);
        if (refreshToken == null || !jwtUtils.validateToken(refreshToken)) {
            throw new IllegalArgumentException("Refresh token không hợp lệ hoặc đã hết hạn");
        }

        String username = jwtUtils.getUsernameFromToken(refreshToken);
        CustomUserDetail userDetail = (CustomUserDetail) customUserDetailService.loadUserByUsername(username);
        Authentication authentication = new UsernamePasswordAuthenticationToken(userDetail, null, userDetail.getAuthorities());

        String accessToken = jwtUtils.generateAccessTokenForUser(authentication);
        String newRefreshToken = jwtUtils.generateRefreshToken(username);
        cookieUtils.addRefreshTokenCookie(response, newRefreshToken, refreshTokenExpirationTime);

        return Map.of("accessToken", accessToken);
    }

    @Override
    public void logout(HttpServletResponse response) {
        cookieUtils.deleteRefreshTokenCookie(response);
    }
}
