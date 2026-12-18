package edu.comillas.icai.gitt.pat.spring.mvc.rest;

import edu.comillas.icai.gitt.pat.spring.mvc.security.SecurityConfig;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.context.annotation.Import;
import org.springframework.http.MediaType;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.request.MockMvcRequestBuilders;
import org.springframework.test.web.servlet.result.MockMvcResultMatchers;

@WebMvcTest(CounterRestController.class)
@Import(SecurityConfig.class)
class CounterRestControllerIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Test
    @WithMockUser(roles = "ADMIN")
    void createCounterOkTest() throws Exception {
        String counter = "{\"name\":\"visits\",\"total\":0}";
        this.mockMvc
                .perform(MockMvcRequestBuilders.post("/api/counters")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(counter))
                .andExpect(MockMvcResultMatchers.status().isCreated())
                .andExpect(MockMvcResultMatchers.content().string(counter));
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    void createInvalidCounterTest() throws Exception {
        String counter = "{\"name\":\"\",\"total\":0}";
        this.mockMvc
                .perform(MockMvcRequestBuilders.post("/api/counters")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(counter))
                .andExpect(MockMvcResultMatchers.status().isBadRequest())
                .andExpect(MockMvcResultMatchers.content().contentType(MediaType.APPLICATION_PROBLEM_JSON))
                .andExpect(MockMvcResultMatchers.jsonPath("$.status").value(400))
                .andExpect(MockMvcResultMatchers.jsonPath("$.errors[0].field").value("name"))
                .andExpect(MockMvcResultMatchers.jsonPath("$.errors[0].error").value("must not be blank"));
    }
}