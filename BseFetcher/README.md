# Screener.in Financial API (Stateless)

A production-grade, stateless Spring Boot API that scrapes real-time financial data from Screener.in.

## Features
- **Stateless Architecture**: No database, no cache. Real-time scraping.
- **Resilience**: Implements Circuit Breaker, Retry, and Timeouts using Resilience4j.
- **REST API**: Clean JSON response with detailed financial tables.
- **Scraping**: Robust HTML parsing using Jsoup.

## Prerequisites
- Java 17+
- Maven 3.8+

## How to Run
1. Open a terminal in the project root.
2. Run the application:
   ```bash
   mvn spring-boot:run
   ```
   *Note: If you are using the local maven wrapper installed by the previous bot:*
   ```powershell
   & .\.maven\apache-maven-3.9.6\bin\mvn.cmd spring-boot:run
   ```

## API Endpoints

### Get Company Data
**GET** `/api/v1/company/{scripCode}`

Example:
`http://localhost:8080/api/v1/company/500325` (Reliance)

**Response:**
```json
{
  "scripCode": "500325",
  "companyName": "Reliance Industries Ltd",
  "currentPrice": "2987.00",
  "ratios": {
    "Market Cap": "20,00,000 Cr",
    "Stock P/E": "25.4"
  },
  "quarterlyResults": { ... },
  "profitLoss": { ... },
  "balanceSheet": { ... }
}
```

## Resilience Configuration
- **Timeout**: 5 seconds per request.
- **Retry**: 2 attempts if Screener fails.
- **Circuit Breaker**: Opens if 50% of requests fail.
