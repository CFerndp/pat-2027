package edu.comillas.icai.gitt.pat.spring.mvc.error;

import edu.comillas.icai.gitt.pat.spring.mvc.rest.FieldErrorDto;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.http.ProblemDetail;
import org.springframework.web.bind.annotation.ControllerAdvice;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.server.ResponseStatusException;

@ControllerAdvice
public class GlobalExceptionHandler {

    @ResponseBody
    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ProblemDetail handleInvalidBody(MethodArgumentNotValidException ex) {
      ProblemDetail problem = ProblemDetail.forStatusAndDetail(
        HttpStatus.BAD_REQUEST, "Hay campos incorrectos en la petición");
      problem.setTitle("Petición incorrecta");
      problem.setProperty("errors", ex.getBindingResult().getFieldErrors().stream().map(error ->
        new FieldErrorDto(error.getDefaultMessage(), error.getField(), error.getRejectedValue())
      ).toList());
      return problem;
    }


    @ResponseBody
    @ExceptionHandler(ResponseStatusException.class)
    public ProblemDetail handleStatusException(ResponseStatusException ex) {
      return ex.getBody();
    }

}
