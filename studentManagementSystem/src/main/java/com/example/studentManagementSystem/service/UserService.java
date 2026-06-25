package com.example.studentManagementSystem.service;

import com.example.studentManagementSystem.model.User;
import com.example.studentManagementSystem.model.UserLoginRequest;

import java.util.List;

public interface UserService {
    public boolean save(User user);

    public User find(long id);

    public List<User> findAll();

    public boolean valid(UserLoginRequest userLoginRequest);
}
