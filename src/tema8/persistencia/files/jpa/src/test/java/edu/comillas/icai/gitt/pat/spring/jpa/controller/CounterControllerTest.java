package edu.comillas.icai.gitt.pat.spring.jpa.controller;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.jdbc.test.autoconfigure.AutoConfigureTestDatabase;
import org.springframework.boot.resttestclient.autoconfigure.AutoConfigureRestTestClient;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.web.servlet.client.RestTestClient;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
@AutoConfigureRestTestClient
@AutoConfigureTestDatabase(replace = AutoConfigureTestDatabase.Replace.ANY)
class CounterControllerTest {
    @Autowired
    RestTestClient client;

    @Test
    void nonExistingCounterTest() {
        // When ...
        client.get().uri("/api/counters/does-not-exist")
                .headers(headers -> headers.setBasicAuth("admin@e.m", "admin"))
                .exchange()
        // Then ...
                .expectStatus().isNotFound();
    }

    @Test
    void wrongCredentialsTest() {
        client.get().uri("/api/counters/does-not-exist")
                .headers(headers -> headers.setBasicAuth("admin@e.m", "wrong"))
                .exchange()
                .expectStatus().isUnauthorized();
    }
}
