package edu.comillas.icai.gitt.pat.spring.jpa.controller;

import edu.comillas.icai.gitt.pat.spring.jpa.entity.User;
import edu.comillas.icai.gitt.pat.spring.jpa.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController
public class UserController {
    @Autowired
    UserRepository userRepository;

    @GetMapping("/api/users/{email}/login")
    public ResponseEntity<User> login(@PathVariable String email, @RequestHeader(value = "Authorization", required = false) String credentials) {
        User user = credentials == null ? null : userRepository.findByCredentials(credentials);
        if (user == null) throw new ResponseStatusException(HttpStatus.UNAUTHORIZED);
        ResponseCookie session = ResponseCookie
                .from("session", user.id.toString())
                .httpOnly(true)
                .secure(true)
                .path("/")
                .maxAge(60)
                .sameSite("Strict")
                .build();
        return ResponseEntity.ok().header(HttpHeaders.SET_COOKIE, session.toString()).body(user);
    }

    @GetMapping("/api/users/{email}/logout")
    public ResponseEntity<Void> logout() {
        ResponseCookie session = ResponseCookie
                .from("session")
                .httpOnly(true)
                .secure(true)
                .path("/")
                .maxAge(0)
                .sameSite("Strict")
                .build();
        return ResponseEntity.ok().header(HttpHeaders.SET_COOKIE, session.toString()).build();
    }

    @PostMapping("/api/users")
    @ResponseStatus(HttpStatus.CREATED)
    public User signup(@RequestBody User user, @RequestHeader(value = "Authorization") String credentials) {
        user.credentials = credentials;
        user.role = "USER";
        try {
            return userRepository.save(user);
        } catch (DataIntegrityViolationException e) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, e.getMessage(), e);
        }
    }

}

