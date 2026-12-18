package edu.comillas.icai.gitt.pat.spring.mvc.rest;

import edu.comillas.icai.gitt.pat.spring.mvc.security.LoginController;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.resttestclient.autoconfigure.AutoConfigureRestTestClient;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.client.RestTestClient;

// RANDOM_PORT: arranca el servidor en un puerto libre, así el test no choca con otra aplicación en el 8080
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
@AutoConfigureRestTestClient
class CounterRestControllerE2ETest {

    @Autowired
    private RestTestClient client;   // ya apunta a http://localhost:<puerto aleatorio>

    private String token;

    @BeforeEach
    void login() {
        token = client.post().uri("/api/login")
                .contentType(MediaType.APPLICATION_JSON)
                .body(new LoginController.Credentials("admin", "password"))
                .exchange()
                .expectStatus().isOk()
                .expectBody(LoginController.Token.class)
                .returnResult().getResponseBody().token();
    }

    @Test
    void existingCounterTest() {
        // Given ...
        String counter = "{\"name\":\"visits\",\"total\":0}";
        client.post().uri("/api/counters")
                .headers(headers -> headers.setBearerAuth(token))
                .contentType(MediaType.APPLICATION_JSON)
                .body(counter)
                .exchange();
        // When ...
        client.get().uri("/api/counters/visits")
                .headers(headers -> headers.setBearerAuth(token))
                .exchange()
        // Then ...
                .expectStatus().isOk()
                .expectBody().json(counter);
    }

    @Test
    void nonExistingCounterTest() {
        client.get().uri("/api/counters/does-not-exist")
                .headers(headers -> headers.setBearerAuth(token))
                .exchange()
                .expectStatus().isNotFound();
    }

    @Test
    void noTokenTest() {
        client.get().uri("/api/counters/visits")
                .exchange()
                .expectStatus().isUnauthorized();
    }

    @Test
    void wrongPasswordTest() {
        client.post().uri("/api/login")
                .contentType(MediaType.APPLICATION_JSON)
                .body(new LoginController.Credentials("admin", "wrong"))
                .exchange()
                .expectStatus().isUnauthorized();
    }
}
