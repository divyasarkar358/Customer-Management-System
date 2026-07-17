package com.shruthi.customer_management_system.Respository;


import org.springframework.data.jpa.repository.JpaRepository;

import com.shruthi.customer_management_system.Entity.User;


public interface UserRepository 
extends JpaRepository<User,Long>{


    User findByUsername(String username);


}
