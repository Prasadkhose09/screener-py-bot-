package com.bsebot;

import com.bsebot.model.CompanyData;
import com.bsebot.service.BseService;
import com.bsebot.service.DatabaseService;
import com.bsebot.service.ExcelService;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        BseService bseService = new BseService();
        ExcelService excelService = new ExcelService();
        DatabaseService databaseService = new DatabaseService();
        Scanner scanner = new Scanner(System.in);

        System.out.println("BSE Data Fetcher Bot");
        System.out.println("--------------------");

        while (true) {
            System.out.print("Enter Scrip Code (or 'exit' to quit): ");
            String input = scanner.nextLine();

            if ("exit".equalsIgnoreCase(input)) {
                break;
            }

            if (input.isBlank())
                continue;

            String[] codes = input.split(",");
            for (String code : codes) {
                String scripCode = code.trim();
                if (scripCode.isEmpty())
                    continue;

                System.out.println("Fetching data for: " + scripCode);
                CompanyData data = bseService.fetchCompanyData(scripCode);

                if (data != null) {
                    System.out.println("Fetched: " + data);
                    excelService.saveCompanyData(data);
                    databaseService.saveCompanyData(data);
                } else {
                    System.out.println("No data found for " + scripCode);
                }

                // Be nice to the API
                try {
                    Thread.sleep(500);
                } catch (InterruptedException e) {
                }
            }
        }

        scanner.close();
    }
}
