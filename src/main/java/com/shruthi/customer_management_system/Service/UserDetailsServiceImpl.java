package com.shruthi.customer_management_system.Service;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.*;

import org.springframework.stereotype.Service;

import com.shruthi.customer_management_system.Entity.User;
import com.shruthi.customer_management_system.Respository.UserRepository;



@Service
public class UserDetailsServiceImpl 
implements UserDetailsService {



@Autowired
private UserRepository userRepository;





@Override
public UserDetails loadUserByUsername(String username)
throws UsernameNotFoundException {



    User user =
    userRepository.findByUsername(username);



    if(user == null){

        throw new UsernameNotFoundException(
        "User not found");

    }



    return org.springframework.security.core.userdetails.User

            .withUsername(user.getUsername())

            .password(user.getPassword())

            .roles(user.getRole())

            .build();


}


}