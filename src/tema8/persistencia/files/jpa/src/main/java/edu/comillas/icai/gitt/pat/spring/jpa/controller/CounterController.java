package edu.comillas.icai.gitt.pat.spring.jpa.controller;

import edu.comillas.icai.gitt.pat.spring.jpa.entity.Counter;
import edu.comillas.icai.gitt.pat.spring.jpa.entity.User;
import edu.comillas.icai.gitt.pat.spring.jpa.repository.CounterRepository;
import edu.comillas.icai.gitt.pat.spring.jpa.repository.UserRepository;
import edu.comillas.icai.gitt.pat.spring.jpa.service.CounterService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.CookieValue;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import java.sql.SQLException;
import java.util.Optional;

@RestController
public class CounterController {
    @Autowired
    CounterService service;

    @PostMapping("/api/counters")
    @ResponseStatus(HttpStatus.CREATED)
    public Counter create(@RequestBody Counter newCounter, @RequestHeader("Authorization") String credentials) {
        User user = service.authenticate(credentials);
        return service.create(newCounter, user);
    }

    @GetMapping("/api/counters/{name}")
    public Counter read(@PathVariable String name, @RequestHeader("Authorization") String credentials) {
        User user = service.authenticate(credentials);
        return service.read(name, user);
    }

    @PostMapping("/api/counters/{name}/increment/{increment}")
    public Counter increment(@PathVariable String name, @PathVariable Long increment, @RequestHeader("Authorization") String credentials) {
        User user = service.authenticate(credentials);
        Counter counter = service.read(name, user);
        return service.increment(counter, increment, user);
    }

    @DeleteMapping("/api/counters/{name}")
    public void delete(@PathVariable String name, @RequestHeader("Authorization") String credentials) {
        User user = service.authenticate(credentials);
        Counter counter = service.read(name, user);
        service.delete(counter, user);
    }

    @ExceptionHandler(DataIntegrityViolationException.class)
    @ResponseStatus(HttpStatus.CONFLICT)
    public void invalidCounter(DataIntegrityViolationException ex) {}

}

