package com.shruthi.customer_management_system.Controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

import com.shruthi.customer_management_system.Service.CustomerService;
import com.shruthi.customer_management_system.Service.ExcelExporter;
import com.shruthi.customer_management_system.Service.PdfExporter;

import jakarta.servlet.http.HttpServletResponse;

@Controller
public class ExportController {

    @Autowired
    private ExcelExporter excelExporter;

    @Autowired
    private PdfExporter pdfExporter;

    @Autowired
    private CustomerService customerService;

    @GetMapping("/export/excel")
    public void exportExcel(HttpServletResponse response) throws Exception {

        response.setContentType("application/octet-stream");

        response.setHeader(
                "Content-Disposition",
                "attachment; filename=customers.xlsx");

        excelExporter.exportExcel(
                customerService.getAllCustomers(),
                response.getOutputStream());
    }

    @GetMapping("/export/pdf")
    public void exportPDF(HttpServletResponse response) throws Exception {

        response.setContentType("application/pdf");

        response.setHeader(
                "Content-Disposition",
                "attachment; filename=customers.pdf");

        pdfExporter.exportPDF(
                customerService.getAllCustomers(),
                response);
    }
}