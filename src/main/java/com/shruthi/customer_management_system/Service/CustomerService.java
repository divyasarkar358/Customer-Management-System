 package com.shruthi.customer_management_system.Service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import com.shruthi.customer_management_system.Entity.Customer;
import com.shruthi.customer_management_system.Respository.CustomerRepository;

@Service
public class CustomerService {

    @Autowired
    private CustomerRepository customerRepository;

    // Get all customers
    public List<Customer> getAllCustomers() {
        return customerRepository.findAll();
    }

    // Get customer by ID
    public Customer getCustomerById(Long id) {
        return customerRepository.findById(id).orElse(null);
    }

    // Save customer
    public Customer saveCustomer(Customer customer) {
        return customerRepository.save(customer);
    }

    // Update customer
    public Customer updateCustomer(Long id, Customer customer) {

        Customer existingCustomer = customerRepository.findById(id).orElse(null);

        if (existingCustomer != null) {

            existingCustomer.setName(customer.getName());
            existingCustomer.setEmail(customer.getEmail());
            existingCustomer.setPhone(customer.getPhone());
            existingCustomer.setAddress(customer.getAddress());
            existingCustomer.setCity(customer.getCity());

            return customerRepository.save(existingCustomer);
        }

        return null;
    }

    // Delete customer
    public void deleteCustomer(Long id) {
        customerRepository.deleteById(id);
    }

    // Search by name
    public List<Customer> searchByName(String name) {
        return customerRepository.findByNameContainingIgnoreCase(name);
    }

    // Search by city
    public List<Customer> searchByCity(String city) {
        return customerRepository.findByCityContainingIgnoreCase(city);
    }

    // Pagination
    public Page<Customer> getCustomersWithPagination(int page, int size) {

        Pageable pageable = PageRequest.of(page, size);

        return customerRepository.findAll(pageable);
    }

    // Sorting
    public List<Customer> sortCustomers(String field) {
        return customerRepository.findAll(Sort.by(Sort.Direction.ASC, field));
    }

    // Dashboard - Total Customers
    public long getTotalCustomers() {
        return customerRepository.count();
    }

    // Dashboard - Total Cities
    public long getTotalCities() {
        return customerRepository.findAll()
                .stream()
                .map(Customer::getCity)
                .distinct()
                .count();
    }

    // Analytics - Customers by City
    public Map<String, Long> getCustomersByCity() {

        List<Customer> customers = customerRepository.findAll();

        Map<String, Long> cityReport = new HashMap<>();

        for (Customer customer : customers) {

            String city = customer.getCity();

            cityReport.put(
                    city,
                    cityReport.getOrDefault(city, 0L) + 1
            );
        }

        return cityReport;
    }
}