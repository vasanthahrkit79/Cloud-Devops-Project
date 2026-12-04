
package com.example.student;

import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
public class StudentController {

    @GetMapping("/")
    public String home() {
        return "Welcome to Student Management API!";
    }

    @GetMapping("/health")
    public String health() {
        return "Application is UP";
    }

    @GetMapping("/students")
    public List<Map<String, Object>> getStudents() {

        return List.of(
            Map.of(
                "id", 1,
                "name", "Vasanth",
                "course", "DevOps",
                "status", "Active"
            ),
            Map.of(
                "id", 2,
                "name", "Rahul",
                "course", "Java",
                "status", "Active"
            ),
            Map.of(
                "id", 3,
                "name", "Priya",
                "course", "AWS",
                "status", "Active"
            )
        );
    }
}