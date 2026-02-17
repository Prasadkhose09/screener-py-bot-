package com.bsebot.service;

import com.bsebot.model.CompanyData;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.SQLException;
import java.sql.Statement;

public class DatabaseService {
    private static final String DB_URL = "jdbc:sqlite:bse_bot.db";

    public DatabaseService() {
        try (Connection conn = DriverManager.getConnection(DB_URL);
             Statement stmt = conn.createStatement()) {
            String sql = """
                CREATE TABLE IF NOT EXISTS company_data (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    scrip_code TEXT NOT NULL,
                    company_name TEXT,
                    price TEXT,
                    change TEXT,
                    percent_change TEXT,
                    update_time TEXT,
                    fetch_timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
                )
            """;
            stmt.execute(sql);
        } catch (SQLException e) {
            System.err.println("Database initialization failed: " + e.getMessage());
        }
    }

    public void saveCompanyData(CompanyData data) {
        String sql = "INSERT INTO company_data(scrip_code, company_name, price, change, percent_change, update_time) VALUES(?,?,?,?,?,?)";

        try (Connection conn = DriverManager.getConnection(DB_URL);
             PreparedStatement pstmt = conn.prepareStatement(sql)) {
            
            pstmt.setString(1, data.scripCode());
            pstmt.setString(2, data.companyName());
            pstmt.setString(3, data.currentPrice());
            pstmt.setString(4, data.change());
            pstmt.setString(5, data.percentChange());
            pstmt.setString(6, data.updateTime());
            
            pstmt.executeUpdate();
            System.out.println("Data saved to Database.");

        } catch (SQLException e) {
            System.err.println("Error saving to database: " + e.getMessage());
        }
    }
}
