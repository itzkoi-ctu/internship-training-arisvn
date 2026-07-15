package training.javaweb.exam.JavaWebExam_ntqlong.security;

import org.jspecify.annotations.Nullable;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import training.javaweb.exam.JavaWebExam_ntqlong.model.User;

import java.util.ArrayList;
import java.util.Collection;
import java.util.List;

public class CustomUserDetail implements UserDetails
{
    private static final Logger log = LoggerFactory.getLogger(CustomUserDetail.class);
    private Long id;
    private String username;
    private String password;
    private Collection<GrantedAuthority> authorities;


    public CustomUserDetail() {}
    public CustomUserDetail(Long id, String username, String password, Collection<GrantedAuthority> authorities) {
        this.id = id;
        this.username = username;
        this.password = password;
        this.authorities = authorities;
    }

    public static CustomUserDetail buildUserDetails(User user){
        List<GrantedAuthority> authorities = new ArrayList<GrantedAuthority>();
        log.info("User {} has been created", user.getUsername(), user.getPassword(), user.getRole());

        authorities.add(new SimpleGrantedAuthority(user.getRole()));
        if(!authorities.isEmpty()){
            for(GrantedAuthority grantedAuthority : authorities){
                log.info("User {} has been created", grantedAuthority.getAuthority());
            }
        }

        return new CustomUserDetail(user.getId(), user.getUsername(), user.getPassword(), authorities);
    }

    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        return authorities;
    }

    @Override
    public @Nullable String getPassword() {
        return password;
    }

    @Override
    public String getUsername() {
        return username;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public void setAuthorities(List<GrantedAuthority> authorities) {
        this.authorities = authorities;
    }
}
