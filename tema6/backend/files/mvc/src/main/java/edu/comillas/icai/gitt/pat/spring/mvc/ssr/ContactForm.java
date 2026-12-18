package edu.comillas.icai.gitt.pat.spring.mvc.ssr;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record ContactForm(
        @NotBlank(message = "El mensaje no puede estar vacío")
        @Size(max = 20)
        String message,
        @Email(message = "El formato del email es incorrecto")
        @NotBlank(message = "El email es obligatorio")
        String email
) {}
