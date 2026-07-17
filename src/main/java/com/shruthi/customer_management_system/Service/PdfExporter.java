package com.shruthi.customer_management_system.Service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.itextpdf.text.Document;
import com.itextpdf.text.Paragraph;
import com.itextpdf.text.pdf.PdfPTable;
import com.itextpdf.text.pdf.PdfWriter;
import com.shruthi.customer_management_system.Entity.Customer;

import jakarta.servlet.http.HttpServletResponse;

@Service
public class PdfExporter {

    public void exportPDF(List<Customer> customers,
                          HttpServletResponse response) throws Exception {

        Document document = new Document();

        PdfWriter.getInstance(document, response.getOutputStream());

        document.open();

        document.add(new Paragraph("Customer Management Report"));
        document.add(new Paragraph(" "));

        PdfPTable table = new PdfPTable(5);

        table.addCell("ID");
        table.addCell("Name");
        table.addCell("Email");
        table.addCell("Phone");
        table.addCell("City");

        for (Customer customer : customers) {

            table.addCell(String.valueOf(customer.getId()));
            table.addCell(customer.getName());
            table.addCell(customer.getEmail());
            table.addCell(customer.getPhone());
            table.addCell(customer.getCity());

        }

        document.add(table);

        document.close();
    }
}