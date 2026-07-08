package training.javaweb.practice.exception;


import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import training.javaweb.practice.dto.response.ErrorResponse;

import java.time.Instant;
import java.time.format.DateTimeParseException;
import java.util.HashMap;
import java.util.Map;
import java.util.NoSuchElementException;

@RestControllerAdvice
public class GlobalExceptionHandler {


//    @ExceptionHandler(IllegalArgumentException.class)
//    public ResponseEntity<ErrorResponse> illegalArgumentExceptionHandler(IllegalArgumentException e) {
//
//        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(new ErrorResponse(HttpStatus.BAD_REQUEST.value(), e.getMessage()));
//
//    }
//
//    @ExceptionHandler(MethodArgumentNotValidException.class)
//    public ResponseEntity<ErrorResponse> handleValidationExceptions(MethodArgumentNotValidException ex) {
//        Map<String, String> errors = new HashMap<>();
//
//        ex.getBindingResult().getAllErrors().forEach((error) -> {
//            String fieldName = ((FieldError) error).getField();
//            String errorMessage = error.getDefaultMessage();
//            errors.put(fieldName, errorMessage);
//        });
//
//
//        return ResponseEntity.badRequest().body(new ErrorResponse(
//                HttpStatus.BAD_REQUEST.value(), "Validation failed", errors, Instant.now()));
//    }
//
//    @ExceptionHandler(NoSuchElementException.class)
//    public ResponseEntity<ErrorResponse> handleNotFound(NoSuchElementException exception) {
//        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(new ErrorResponse(HttpStatus.NOT_FOUND.value(), exception.getMessage()));
//    }
//
//    @ExceptionHandler(HttpMessageNotReadableException.class)
//    public ResponseEntity<ErrorResponse> handleNotReadable(HttpMessageNotReadableException ex) {
//
//        Throwable cause = ex.getMostSpecificCause();
//
//        if (cause instanceof DateTimeParseException) {
//
//            return ResponseEntity.badRequest().body(
//                    new ErrorResponse(HttpStatus.BAD_REQUEST.value(), "plantedDate must be in yyyy-MM-dd format.")
//            );
//        }
//
//        return ResponseEntity.badRequest().body(
//                new ErrorResponse(HttpStatus.BAD_REQUEST.value(), "Request body is invalid.")
//        );
//    }
//    @ExceptionHandler(IllegalStateException.class)
//    public ResponseEntity<ErrorResponse> handleIllegalState(IllegalStateException e){
//
//        return ResponseEntity.status(HttpStatus.CONFLICT)
//                .body(new ErrorResponse(
//                        HttpStatus.CONFLICT.value(),
//                        e.getMessage()
//                ));
//    }
    @ExceptionHandler(Exception.class)
    public ResponseEntity<ErrorResponse> handleException(Exception exception) {
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(new ErrorResponse(HttpStatus.INTERNAL_SERVER_ERROR.value(), exception.getMessage()));
    }



}
