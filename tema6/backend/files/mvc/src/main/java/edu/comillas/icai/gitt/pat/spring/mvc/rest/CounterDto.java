package edu.comillas.icai.gitt.pat.spring.mvc.rest;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record CounterDto(@NotBlank String name, @NotNull Long total) { }


