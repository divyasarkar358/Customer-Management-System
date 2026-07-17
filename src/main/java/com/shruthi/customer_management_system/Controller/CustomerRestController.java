package com.shruthi.customer_management_system.Controller;

import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.shruthi.customer_management_system.Entity.Customer;
import com.shruthi.customer_management_system.Service.CustomerService;

@RestController
@RequestMapping("/api/customers")
@CrossOrigin(origins = "http://localhost:5173")
public class CustomerRestController {

    @Autowired
    private CustomerService customerService;

    // Get all customers
    @GetMapping
    public List<Customer> getAllCustomers() {
        return customerService.getAllCustomers();
    }

    // Get customer by ID
    @GetMapping("/{id}")
    public Customer getCustomerById(@PathVariable Long id) {
        return customerService.getCustomerById(id);
    }

    // Add customer
    @PostMapping
    public Customer addCustomer(@RequestBody Customer customer) {
        return customerService.saveCustomer(customer);
    }

    // Update customer
    @PutMapping("/{id}")
    public Customer updateCustomer(
            @PathVariable Long id,
            @RequestBody Customer customer) {

        return customerService.updateCustomer(id, customer);
    }

    // Delete customer
    @DeleteMapping("/{id}")
    public void deleteCustomer(@PathVariable Long id) {
        customerService.deleteCustomer(id);
    }

    // Search by name
    @GetMapping("/search")
    public List<Customer> searchByName(@RequestParam String name) {
        return customerService.searchByName(name);
    }

    // Search by city
    @GetMapping("/city")
    public List<Customer> searchByCity(@RequestParam String city) {
        return customerService.searchByCity(city);
    }
    @GetMapping("/count")
public long getCustomerCount() {
    return customerService.getTotalCustomers();
}

@GetMapping("/cities")
public long getCityCount() {
    return customerService.getTotalCities();
}

@GetMapping("/search/all")
public List<Customer> searchCustomers(@RequestParam String keyword) {

    List<Customer> customers = customerService.getAllCustomers();

    return customers.stream()
            .filter(c ->
                    c.getName().toLowerCase().contains(keyword.toLowerCase())
                 || c.getEmail().toLowerCase().contains(keyword.toLowerCase())
                 || c.getCity().toLowerCase().contains(keyword.toLowerCase()))
            .toList();
}
@GetMapping("/city-report")
public Map<String, Long> getCityReport() {

    return customerService.getCustomersByCity();

}
}