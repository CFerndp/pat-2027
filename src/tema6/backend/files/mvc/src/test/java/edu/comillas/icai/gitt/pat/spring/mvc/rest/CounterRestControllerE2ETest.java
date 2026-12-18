package edu.comillas.icai.gitt.pat.spring.mvc.rest;

import edu.comillas.icai.gitt.pat.spring.mvc.security.LoginController;
import org.junit.jupiter.api.Assertions;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.resttestclient.TestRestTemplate;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.DEFINED_PORT)
class CounterRestControllerE2ETest {

    private final TestRestTemplate restTemplate = new TestRestTemplate();
    private final HttpHeaders headers = new HttpHeaders();

    @BeforeEach
    public void login() {
        LoginController.Token token = restTemplate.postForObject(
                "http://localhost:8080/api/login",
                new LoginController.Credentials("admin", "password"),
                LoginController.Token.class);
        headers.setBearerAuth(token.token());
        headers.setContentType(MediaType.APPLICATION_JSON);
    }

    @Test
    public void existingCounterTest() {
        // Given ...
        String counter = "{\"name\":\"visits\",\"total\":0}";
        restTemplate.exchange(
                "http://localhost:8080/api/counters", HttpMethod.POST,
                new HttpEntity<>(counter, headers), String.class);
        // When ...
        ResponseEntity<String> response = restTemplate.exchange(
                "http://localhost:8080/api/counters/visits",
                HttpMethod.GET, new HttpEntity<>(headers), String.class);
        // Then ...
        Assertions.assertEquals(HttpStatus.OK, response.getStatusCode());
        Assertions.assertEquals(counter, response.getBody());
    }

    @Test
    public void nonExistingCounterTest() {
        ResponseEntity<Void> response = restTemplate.exchange(
                "http://localhost:8080/api/counters/does-not-exist",
                HttpMethod.GET, new HttpEntity<>(headers), Void.class);
        Assertions.assertEquals(HttpStatus.NOT_FOUND, response.getStatusCode());
    }

    @Test
    public void noTokenTest() {
        ResponseEntity<Void> response = restTemplate.exchange(
                "http://localhost:8080/api/counters/visits",
                HttpMethod.GET, HttpEntity.EMPTY, Void.class);
        Assertions.assertEquals(HttpStatus.UNAUTHORIZED, response.getStatusCode());
    }
}
