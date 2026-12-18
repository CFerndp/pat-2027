package edu.comillas.icai.gitt.pat.spring.jpa.repository;

import edu.comillas.icai.gitt.pat.spring.jpa.entity.Counter;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.data.jpa.test.autoconfigure.DataJpaTest;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

@DataJpaTest
class CounterRepositoryTest {
    @Autowired CounterRepository counterRepository;

    @Test void deleteByNameSqlTest() {
        // Given ...
        Counter counter = new Counter();
        counter.name = "visits";
        counter.total = 0L;
        counterRepository.save(counter);
        // When ...
        int deleted = counterRepository.deleteByNameSql("visits");
        // Then ...
        assertEquals(1, deleted);
        assertTrue(counterRepository.findByName("visits").isEmpty());
    }
}
