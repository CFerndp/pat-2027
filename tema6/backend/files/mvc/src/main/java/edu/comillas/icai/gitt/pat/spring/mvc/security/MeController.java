package edu.comillas.icai.gitt.pat.spring.mvc.security;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;
import java.util.List;
@RestController
public class MeController {
  public record MeResponse(String username, String name, String email, String department, List<String> roles) { }
  @GetMapping("/api/me")
  public MeResponse me(@AuthenticationPrincipal Jwt jwt) {
    return new MeResponse(jwt.getSubject(), jwt.getClaimAsString("name"), jwt.getClaimAsString("email"),
        jwt.getClaimAsString("department"), jwt.getClaimAsStringList("roles"));
  }
}
