package com.example.studentManagementSystem.service;

import com.example.studentManagementSystem.model.User;
import com.example.studentManagementSystem.model.UserDetailsImpl;
import com.example.studentManagementSystem.repository.UserRepository;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

@Service
public class UserDetailsServiceImpl implements UserDetailsService {

    private final UserRepository userRepository;

    public UserDetailsServiceImpl(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Override
    public UserDetails loadUserByUsername(String rollNumber) throws UsernameNotFoundException {
        User user = userRepository.findByRollNumber(rollNumber)
                .orElseThrow(() -> new UsernameNotFoundException("User not found with rollNumber: " + rollNumber));
        return new UserDetailsImpl(user);
    }
}
