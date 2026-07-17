package com.shruthi.customer_management_system.Respository;


import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.shruthi.customer_management_system.Entity.Customer;


public interface CustomerRepository 
extends JpaRepository<Customer, Long>{



    // Search customer by name

    List<Customer> findByNameContainingIgnoreCase(String name);



    // Search customer by city

    List<Customer> findByCityContainingIgnoreCase(String city);



}