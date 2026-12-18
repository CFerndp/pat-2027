package edu.comillas.icai.gitt.pat.spring.mvc.rest;

import org.springframework.validation.BindingResult;
import org.springframework.validation.FieldError;

import java.util.List;

public class InvalidCounterException extends RuntimeException {
    private List<FieldError> errors;
    public InvalidCounterException(BindingResult result) {
        this.errors = result.getFieldErrors();
    }
    public List<FieldError> getErrors() {
        return errors;
    }
}
