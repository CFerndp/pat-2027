package edu.comillas.icai.gitt.pat.spring.mvc.http;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.client.RestClient;

@Configuration
public class HttpClientConfig {

    // RestClient.Builder lo crea Spring Boot con los timeouts de spring.http.clients.*
    @Bean
    public RestClient httpClient(RestClient.Builder builder) {
        return builder.build();
    }
}
