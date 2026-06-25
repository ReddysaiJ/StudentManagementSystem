package com.example.studentManagementSystem.model;

public record UserLoginRequest(
        String rollNumber,
        String password
) {
}
