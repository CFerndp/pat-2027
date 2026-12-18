package edu.comillas.icai.gitt.pat.spring.jpa.repository;

import edu.comillas.icai.gitt.pat.spring.jpa.entity.Counter;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.CrudRepository;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;

public interface CounterRepository extends CrudRepository<Counter, Long> {
    Optional<Counter> findByName(String name);
    @Transactional
    @Modifying
    @Query(value = "DELETE FROM counter WHERE name = :name", nativeQuery = true)
    int deleteByNameSql(String name);
}
