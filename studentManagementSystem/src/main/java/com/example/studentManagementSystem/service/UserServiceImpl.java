package com.example.studentManagementSystem.service;

import com.example.studentManagementSystem.model.User;
import com.example.studentManagementSystem.model.UserLoginRequest;
import com.example.studentManagementSystem.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
class UserServiceImpl implements UserService{
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public UserServiceImpl(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    @Transactional
    public boolean save(User user) {
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        User u = userRepository.save(user);
        return true;
    }

    @Override
    public User find(long id) {
        return userRepository.findById(id)
                .orElse(null);
    }

    @Override
    public List<User> findAll() {
        return userRepository.findAll();
    }

    @Override
    @Transactional(readOnly = true)
    public boolean valid(UserLoginRequest userLoginRequest) {
        User u = userRepository.findByRollNumber(userLoginRequest.rollNumber()).orElse(null);
        if(u == null)
            return false;

        return u.getPassword().equals(userLoginRequest.password());
    }
}
