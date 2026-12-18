package edu.comillas.icai.gitt.pat.spring.mvc.security;

import java.util.Map;
import java.util.List;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.security.oauth2.jwt.JwsHeader;
import org.springframework.security.oauth2.jwt.JwtClaimsSet;
import org.springframework.security.oauth2.jwt.JwtEncoder;
import org.springframework.security.oauth2.jwt.JwtEncoderParameters;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import java.time.Instant;
import java.time.temporal.ChronoUnit;

@RestController
public class LoginController {

    public record Credentials(String username, String password) { }
    public record Token(String token) { }
    public record UserProfile(String name, String email, String department, List<String> permissions) { }
    private final Map<String, UserProfile> profiles = Map.of(
        "user", new UserProfile("Ana Pérez", "ana@pat.icai", "marketing", List.of("counters:read")),
        "admin", new UserProfile("Luis Gómez", "luis@pat.icai", "it", List.of("counters:read", "counters:write", "counters:delete")));

    private final AuthenticationManager authenticationManager;
    private final JwtEncoder jwtEncoder;
    private final long minutes;

    public LoginController(AuthenticationManager authenticationManager, JwtEncoder jwtEncoder,
                           @Value("${jwt.minutes}") long minutes) {
        this.authenticationManager = authenticationManager;
        this.jwtEncoder = jwtEncoder;
        this.minutes = minutes;
    }

    @PostMapping("/api/login")
    public Token login(@RequestBody Credentials credentials) {
        Authentication authentication;
        try {
            authentication = authenticationManager.authenticate(
                UsernamePasswordAuthenticationToken.unauthenticated(credentials.username(), credentials.password()));
        } catch (AuthenticationException e) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED);
        }
        Instant now = Instant.now();
        UserProfile profile = profiles.get(authentication.getName());
        JwtClaimsSet claims = JwtClaimsSet.builder()
            .issuer("pat-counters")
            .subject(authentication.getName())
            .claim("name", profile.name())
            .claim("email", profile.email())
            .claim("department", profile.department())
            .claim("scope", String.join(" ", profile.permissions()))
            .issuedAt(now)
            .expiresAt(now.plus(minutes, ChronoUnit.MINUTES))
            .claim("roles", authentication.getAuthorities().stream()
                .map(GrantedAuthority::getAuthority)
                .filter(role -> role.startsWith("ROLE_"))
                .map(role -> role.substring("ROLE_".length())).toList())
            .build();
        JwsHeader header = JwsHeader.with(MacAlgorithm.HS256).build();
        return new Token(jwtEncoder.encode(JwtEncoderParameters.from(header, claims)).getTokenValue());
    }
}
