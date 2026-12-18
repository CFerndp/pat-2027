package edu.comillas.icai.gitt.pat.spring.jpa.repository;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.data.jpa.test.autoconfigure.DataJpaTest;
import org.springframework.dao.EmptyResultDataAccessException;
import org.springframework.jdbc.core.JdbcTemplate;

import java.util.Map;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertThrows;

@DataJpaTest
class JdbcTemplateTest {
    @Autowired JdbcTemplate jdbc;
    final String maliciousUserCredentials = "'wrong credentials' OR ID = 1";

    @Test void vulnerableCodeSqlInjectionTest() {
        String sql = "SELECT * FROM USERS WHERE CREDENTIALS = " + maliciousUserCredentials;

        Map<String, Object> authenticatedUser = jdbc.queryForMap(sql);

        assertNotNull(authenticatedUser);
        assertEquals(1L, authenticatedUser.get("ID"));
    }

    @Test void protectedCodeSqlInjectionTest() {
        String parameterizedSql = "SELECT * FROM USERS WHERE CREDENTIALS = ?";

        assertThrows(EmptyResultDataAccessException.class,
                () -> jdbc.queryForMap(parameterizedSql, maliciousUserCredentials));
    }
}
