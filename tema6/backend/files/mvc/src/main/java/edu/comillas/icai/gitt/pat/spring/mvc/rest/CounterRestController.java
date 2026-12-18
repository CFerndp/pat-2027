package edu.comillas.icai.gitt.pat.spring.mvc.rest;


import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ProblemDetail;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
public class CounterRestController {

    private final Map<String, CounterDto> counters = new HashMap<>();

    @PostMapping("/api/counters/{name}")
    @ResponseStatus(HttpStatus.CREATED)
    public CounterDto create(@PathVariable String name) {
        return create(new CounterDto(name, 0L), null);
    }

    @PostMapping("/api/counters")
    @ResponseStatus(HttpStatus.CREATED)
    @PreAuthorize("hasRole('ADMIN')")
    public CounterDto create(@Valid @RequestBody CounterDto newCounter, BindingResult result) {
        if (result != null && result.hasErrors()) {
            throw new InvalidCounterException(result);
        }
        if (counters.containsKey(newCounter.name())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT);
        }
        counters.put(newCounter.name(), newCounter);
        return newCounter;
    }

    @Operation(summary = "Devuelve el contador indicado")
    @ApiResponse(responseCode = "200", description = "El contador existe")
    @ApiResponse(responseCode = "404", description = "El contador no existe")
    @GetMapping("/api/counters/{name}")
    public CounterDto counter(@PathVariable String name) {
        return find(name);
    }

    @PostMapping("/api/counters/{name}/increment/{increment}")
    public CounterDto increment(@PathVariable String name, @PathVariable Integer increment) {
        CounterDto currentCounter = find(name);
        CounterDto incrementedCounter = new CounterDto(name, currentCounter.total() + increment);
        counters.put(name, incrementedCounter);
        return incrementedCounter;
    }

    @DeleteMapping("/api/counters/{name}")
    @PreAuthorize("hasRole('ADMIN')")
    public void delete(@PathVariable String name) {
        counters.remove(name);
    }

    @ExceptionHandler(InvalidCounterException.class)
    public ProblemDetail invalidCounter(InvalidCounterException ex) {
      ProblemDetail problem = ProblemDetail.forStatusAndDetail(
        HttpStatus.BAD_REQUEST, "Hay campos incorrectos en el contador");
      problem.setTitle("Contador incorrecto");
      problem.setProperty("errors", ex.getErrors().stream().map(error ->
        new FieldErrorDto(error.getDefaultMessage(), error.getField(), error.getRejectedValue())
      ).toList());
      return problem;
    }

    private CounterDto find(String name) {
        if (!counters.containsKey(name)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND);
        }
        return counters.get(name);
    }
}
