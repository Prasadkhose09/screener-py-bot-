package com.bsebot.service;

import com.bsebot.model.CompanyData;
import org.jsoup.Jsoup;
import org.jsoup.nodes.Document;
import org.jsoup.nodes.Element;
import org.jsoup.select.Elements;

import javax.net.ssl.*;
import java.io.IOException;
import java.security.cert.X509Certificate;
import java.util.*;

public class BseService {

    public CompanyData fetchCompanyData(String scripCode) {
        String url = "https://www.screener.in/company/" + scripCode + "/";

        try {
            Document doc = Jsoup.connect(url)
                    .userAgent(
                            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36")
                    .sslSocketFactory(socketFactory())
                    .ignoreHttpErrors(true)
                    .get();

            String name = doc.select("h1").first() != null ? doc.select("h1").first().text() : scripCode;

            String currentPrice = "0.00";
            String percentChange = "0.00";
            String change = "0.00";

            Elements topRatios = doc.select("#top-ratios li");
            for (Element li : topRatios) {
                String nameLabel = li.select(".name").text();
                if (nameLabel.contains("Current Price")) {
                    currentPrice = li.select(".value .number").text();
                }
            }

            if (currentPrice.equals("0.00")) {
                Element priceEl = doc.select(".flex.flex-align-center span").first();
                if (priceEl != null && priceEl.text().contains("₹")) {
                    currentPrice = priceEl.text().replace("₹", "").trim();
                }
            }

            Element changeEl = doc.selectFirst(".font-size-12.up, .font-size-12.down");
            if (changeEl != null) {
                percentChange = changeEl.text().replace("%", "").trim();
            }

            Map<String, List<List<String>>> quarterlyResults = parseTable(doc, "#quarters table");
            Map<String, List<List<String>>> profitAndLoss = parseTable(doc, "#profit-loss table");
            Map<String, List<List<String>>> balanceSheet = parseTable(doc, "#balance-sheet table");
            Map<String, List<List<String>>> cashFlow = parseTable(doc, "#cash-flow table");

            Map<String, List<List<String>>> shareholding = parseTable(doc, "#shareholding table");
            if (shareholding.get("data") == null || shareholding.get("data").isEmpty()) {
                shareholding = parseTable(doc, "#investors table");
            }

            Map<String, List<List<String>>> ratios = new HashMap<>();

            String updateTime = new Date().toString();

            return new CompanyData(
                    scripCode, name, currentPrice, change, percentChange, updateTime,
                    quarterlyResults, profitAndLoss, balanceSheet, shareholding, cashFlow, ratios);

        } catch (Exception e) {
            System.err.println("Error fetching data for " + scripCode + ": " + e.getMessage());
            return null;
        }
    }

    private SSLSocketFactory socketFactory() {
        TrustManager[] trustAllCerts = new TrustManager[] { new X509TrustManager() {
            public java.security.cert.X509Certificate[] getAcceptedIssuers() {
                return null;
            }

            public void checkClientTrusted(X509Certificate[] certs, String authType) {
            }

            public void checkServerTrusted(X509Certificate[] certs, String authType) {
            }
        } };

        try {
            SSLContext sc = SSLContext.getInstance("SSL");
            sc.init(null, trustAllCerts, new java.security.SecureRandom());
            return sc.getSocketFactory();
        } catch (Exception e) {
            throw new RuntimeException(e);
        }
    }

    private Map<String, List<List<String>>> parseTable(Document doc, String selector) {
        Map<String, List<List<String>>> tableData = new LinkedHashMap<>();
        Element table = doc.selectFirst(selector);

        List<List<String>> headers = new ArrayList<>();
        List<List<String>> rows = new ArrayList<>();

        if (table != null) {
            List<String> headerRow = new ArrayList<>();
            for (Element th : table.select("thead th")) {
                headerRow.add(th.text().trim());
            }
            if (!headerRow.isEmpty()) {
                headers.add(headerRow);
            }

            for (Element tr : table.select("tbody tr")) {
                List<String> rowData = new ArrayList<>();
                for (Element td : tr.select("td")) {
                    rowData.add(td.text().trim());
                }
                if (!rowData.isEmpty()) {
                    rows.add(rowData);
                }
            }
        }

        tableData.put("headers", headers);
        tableData.put("data", rows);
        return tableData;
    }
}
