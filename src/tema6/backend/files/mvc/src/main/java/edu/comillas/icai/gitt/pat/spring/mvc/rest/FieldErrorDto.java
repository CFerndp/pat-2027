package edu.comillas.icai.gitt.pat.spring.mvc.rest;

public record FieldErrorDto(String error, String field, Object rejectedValue) { }
