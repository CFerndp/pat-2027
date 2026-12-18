package edu.comillas.icai.gitt.pat.spring.jpa.service;

import edu.comillas.icai.gitt.pat.spring.jpa.entity.Counter;
import edu.comillas.icai.gitt.pat.spring.jpa.entity.Operation;
import edu.comillas.icai.gitt.pat.spring.jpa.entity.User;
import edu.comillas.icai.gitt.pat.spring.jpa.repository.CounterRepository;
import edu.comillas.icai.gitt.pat.spring.jpa.repository.OperationRepository;
import edu.comillas.icai.gitt.pat.spring.jpa.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.sql.Timestamp;
import java.time.Instant;

@Service
public class CounterService {
    @Autowired
    UserRepository userRepository;
    @Autowired
    CounterRepository counterRepository;
    @Autowired
    OperationRepository operationRepository;

    public User authenticate(String credentials) {
        User user = userRepository.findByCredentials(credentials);
        if (user != null) {
            return user;
        }
        throw new ResponseStatusException(HttpStatus.UNAUTHORIZED);
    }
    public Counter create(Counter newCounter, User user) {
        Counter counter = counterRepository.save(newCounter);
        Operation operation = new Operation();
        operation.counterId = counter.id;
        operation.userId = user.id;
        operation.date = Timestamp.from(Instant.now());
        operation.type = "CREATE";
        operationRepository.save(operation);
        return counter;
    }
    public Counter read(String name, User user) {
        Counter counter = counterRepository.findByName(name);
        if (counter == null) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND);
        }
        Operation operation = new Operation();
        operation.counterId = counter.id;
        operation.userId = user.id;
        operation.date = Timestamp.from(Instant.now());
        operation.type = "READ";
        operationRepository.save(operation);
        return counter;
    }
    public Counter increment(Counter counter, Long increment, User user) {
        counter.total += increment;
        counter = counterRepository.save(counter);
        Operation operation = new Operation();
        operation.counterId = counter.id;
        operation.userId = user.id;
        operation.date = Timestamp.from(Instant.now());
        operation.type = "UPDATE";
        operationRepository.save(operation);
        return counter;
    }
    public void     delete(Counter counter, User user) {
        counterRepository.delete(counter);
        Operation operation = new Operation();
        operation.counterId = counter.id;
        operation.userId = user.id;
        operation.date = Timestamp.from(Instant.now());
        operation.type = "DELETE";
        operationRepository.save(operation);
    }
}

