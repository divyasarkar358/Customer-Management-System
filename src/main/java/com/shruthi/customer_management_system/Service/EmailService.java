package com.shruthi.customer_management_system.Service;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;

import org.springframework.stereotype.Service;



@Service
public class EmailService {



@Autowired
private JavaMailSender mailSender;




public void sendRegistrationMail(String email){



    SimpleMailMessage message =
            new SimpleMailMessage();



    message.setTo(email);


    message.setSubject(
    "Customer Registration Successful");



    message.setText(
    "Welcome to Customer Management System");


    mailSender.send(message);



}



}