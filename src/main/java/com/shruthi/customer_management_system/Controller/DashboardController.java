package com.shruthi.customer_management_system.Controller;



import org.springframework.beans.factory.annotation.Autowired;

import org.springframework.stereotype.Controller;

import org.springframework.ui.Model;

import org.springframework.web.bind.annotation.GetMapping;


import com.shruthi.customer_management_system.Respository.CustomerRepository;



@Controller
public class DashboardController {



@Autowired
private CustomerRepository customerRepository;




@GetMapping("/dashboard")

public String dashboard(Model model){



long totalCustomers =
customerRepository.count();



model.addAttribute(
"totalCustomers",
totalCustomers);



return "dashboard";


}



}