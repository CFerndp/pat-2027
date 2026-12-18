package edu.comillas.icai.gitt.pat.spring.jpa.repository;

import edu.comillas.icai.gitt.pat.spring.jpa.entity.Counter;
import jakarta.transaction.Transactional;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.CrudRepository;

public interface CounterRepository extends CrudRepository<Counter, Long> {
    Counter findByName(String name);
    @Transactional
    @Modifying
    @Query(value = "DELETE counter WHERE name = :name", nativeQuery = true)
    void deleteByNameSql(String name);
}
