package com.bsebot;

import java.io.FileWriter;
import java.net.CookieManager;
import java.net.CookiePolicy;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;

public class Discovery {
    public static void main(String[] args) throws Exception {
        // Cookie Manager to handle sessions
        CookieManager cookieManager = new CookieManager();
        cookieManager.setCookiePolicy(CookiePolicy.ACCEPT_ALL);

        HttpClient client = HttpClient.newBuilder()
                .cookieHandler(cookieManager)
                .connectTimeout(Duration.ofSeconds(20))
                .followRedirects(HttpClient.Redirect.NORMAL)
                .build();

        String userAgent = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36";

        try (FileWriter writer = new FileWriter("discovery_output.txt")) {

            // 1. Visit Home Page to get Cookies
            writer.write("Visiting Home Page...\n");
            HttpRequest homeReq = HttpRequest.newBuilder()
                    .uri(URI.create("https://www.bseindia.com/"))
                    .header("User-Agent", userAgent)
                    .GET()
                    .build();
            client.send(homeReq, HttpResponse.BodyHandlers.ofString());
            writer.write("Cookies obtained.\n");
            writer.write("--------------------------------------------------\n");

            // 2. Probe Endpoints
            String scripCode = "500325";
            String[] urls = {
                    // TabResults variants
                    "https://api.bseindia.com/BseIndiaAPI/api/TabResults/w?scripcode=" + scripCode + "&tabtype=RESULTS",
                    "https://api.bseindia.com/BseIndiaAPI/api/TabResults/w?scripcode=" + scripCode + "&tabtype=SHP",
                    "https://api.bseindia.com/BseIndiaAPI/api/TabResults/w?scripcode=" + scripCode
                            + "&tabtype=Shareholding",
                    "https://api.bseindia.com/BseIndiaAPI/api/TabResults/w?scripcode=" + scripCode
                            + "&tabtype=FINANCIALS",

                    // Specific APIs
                    "https://api.bseindia.com/BseIndiaAPI/api/StockReachGraph/w?scripcode=" + scripCode
                            + "&flag=0&fromdate=&todate=&seriesid=",
                    "https://api.bseindia.com/BseIndiaAPI/api/ShareholdingPattern/w?scripcode=" + scripCode + "&flag=",
                    "https://api.bseindia.com/BseIndiaAPI/api/CorporateAction/w?scripcode=" + scripCode + "&flag=",

                    // Screener as backup check
                    "https://www.screener.in/company/" + scripCode + "/"
            };

            for (String url : urls) {
                writer.write("Testing: " + url + "\n");
                try {
                    HttpRequest request = HttpRequest.newBuilder()
                            .uri(URI.create(url))
                            .header("User-Agent", userAgent)
                            .header("Referer", "https://www.bseindia.com/")
                            .header("Accept", "application/json, text/plain, */*")
                            .GET()
                            .build();

                    HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
                    writer.write("Status: " + response.statusCode() + "\n");

                    String body = response.body();
                    // Truncate if too long (HTML)
                    if (body.length() > 2000) {
                        writer.write("Body (Truncated): " + body.substring(0, 2000) + "...\n");
                    } else {
                        writer.write("Body: " + body + "\n");
                    }
                } catch (Exception e) {
                    writer.write("Error: " + e.getMessage() + "\n");
                }
                writer.write("--------------------------------------------------\n");
            }
        }
        System.out.println("Discovery complete.");
    }
}
