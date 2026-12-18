package edu.comillas.icai.gitt.pat.spring.mvc.tasks;

import jakarta.validation.constraints.NotNull;

public record XkcdDto(@NotNull String title, @NotNull String alt, @NotNull Integer num) { }
