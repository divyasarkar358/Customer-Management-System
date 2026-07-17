package com.shruthi.customer_management_system.Controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.shruthi.customer_management_system.Entity.User;
import com.shruthi.customer_management_system.Respository.UserRepository;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173")
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    @PostMapping("/login")
    public String login(@RequestBody User loginUser) {

        User user = userRepository.findByUsername(loginUser.getUsername());

        if (user == null) {
            return "USER_NOT_FOUND";
        }

        if (!user.getPassword().equals(loginUser.getPassword())) {
            return "INVALID_PASSWORD";
        }

        return "LOGIN_SUCCESS";
    }
}