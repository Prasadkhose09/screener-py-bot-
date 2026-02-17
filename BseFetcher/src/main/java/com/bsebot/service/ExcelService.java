package com.bsebot.service;

import com.bsebot.model.CompanyData;
import org.apache.poi.ss.usermodel.*;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;

import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;

public class ExcelService {
    private static final String FILE_NAME = "BseData.xlsx";

    public void saveCompanyData(CompanyData data) {
        try (Workbook workbook = getWorkbook()) {
            // Create a safe sheet name (exclude special chars if needed)
            String sheetName = data.companyName().replaceAll("[^a-zA-Z0-9 ]", "").trim();
            if (sheetName.length() > 30)
                sheetName = sheetName.substring(0, 30);

            // Check if sheet exists, if so delete? Or just append?
            // POI doesn't easily delete sheets by name index without shifting.
            // Let's just create a unique name if exists or use "Financials"
            Sheet sheet = workbook.getSheet(sheetName);
            if (sheet != null) {
                int index = workbook.getSheetIndex(sheet);
                workbook.removeSheetAt(index);
            }
            sheet = workbook.createSheet(sheetName);

            int rowIndex = 0;

            // Header Info
            Row titleRow = sheet.createRow(rowIndex++);
            titleRow.createCell(0).setCellValue("Company: " + data.companyName() + " (" + data.scripCode() + ")");
            titleRow.getCell(0).setCellStyle(createBoldStyle(workbook));

            Row priceRow = sheet.createRow(rowIndex++);
            priceRow.createCell(0).setCellValue("Price: " + data.currentPrice() + " (" + data.percentChange() + "%)");

            rowIndex++; // spacer

            // Write Sections
            rowIndex = writeSection(sheet, rowIndex, "Quarterly Results", data.quarterlyResults());
            rowIndex = writeSection(sheet, rowIndex, "Profit & Loss", data.profitAndLoss());
            rowIndex = writeSection(sheet, rowIndex, "Balance Sheet", data.balanceSheet());
            rowIndex = writeSection(sheet, rowIndex, "Cash Flows", data.cashFlow());
            rowIndex = writeSection(sheet, rowIndex, "Shareholding Pattern", data.shareholdingPattern());

            // Auto-size first few columns
            for (int i = 0; i < 15; i++) {
                sheet.autoSizeColumn(i);
            }

            try (FileOutputStream fos = new FileOutputStream(FILE_NAME)) {
                workbook.write(fos);
            }
            System.out.println("Data saved to Excel: " + FILE_NAME);

        } catch (IOException e) {
            System.err.println("Error writing to Excel: " + e.getMessage());
            e.printStackTrace();
        }
    }

    private int writeSection(Sheet sheet, int rowIndex, String title,
            java.util.Map<String, java.util.List<java.util.List<String>>> dataMap) {
        if (dataMap == null || dataMap.isEmpty())
            return rowIndex;

        java.util.List<java.util.List<String>> headers = dataMap.get("headers");
        java.util.List<java.util.List<String>> rows = dataMap.get("data");

        if ((headers == null || headers.isEmpty()) && (rows == null || rows.isEmpty()))
            return rowIndex;

        // Section Title
        Row sectionRow = sheet.createRow(rowIndex++);
        Cell sectionCell = sectionRow.createCell(0);
        sectionCell.setCellValue(title);
        sectionCell.setCellStyle(createHeaderStyle(workbook(sheet)));

        // Write Headers
        if (headers != null) {
            for (java.util.List<String> headerRowData : headers) {
                Row row = sheet.createRow(rowIndex++);
                int colIndex = 0;
                for (String text : headerRowData) {
                    Cell cell = row.createCell(colIndex++);
                    cell.setCellValue(text);
                    cell.setCellStyle(createBoldStyle(workbook(sheet)));
                }
            }
        }

        // Write Data
        if (rows != null) {
            for (java.util.List<String> rowData : rows) {
                Row row = sheet.createRow(rowIndex++);
                int colIndex = 0;
                for (String text : rowData) {
                    row.createCell(colIndex++).setCellValue(text);
                }
            }
        }

        return rowIndex + 2; // Add spacing
    }

    private Workbook getWorkbook() throws IOException {
        File file = new File(FILE_NAME);
        if (file.exists()) {
            try (FileInputStream fis = new FileInputStream(file)) {
                return new XSSFWorkbook(fis);
            }
        } else {
            return new XSSFWorkbook();
        }
    }

    private Workbook workbook(Sheet sheet) {
        return sheet.getWorkbook();
    }

    private CellStyle createBoldStyle(Workbook wb) {
        CellStyle style = wb.createCellStyle();
        Font font = wb.createFont();
        font.setBold(true);
        style.setFont(font);
        return style;
    }

    private CellStyle createHeaderStyle(Workbook wb) {
        CellStyle style = wb.createCellStyle();
        Font font = wb.createFont();
        font.setBold(true);
        font.setColor(IndexedColors.WHITE.getIndex());
        font.setFontHeightInPoints((short) 12);
        style.setFont(font);

        style.setFillForegroundColor(IndexedColors.DARK_BLUE.getIndex());
        style.setFillPattern(FillPatternType.SOLID_FOREGROUND);
        return style;
    }
}
