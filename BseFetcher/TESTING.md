# Postman Test Flow

This guide explains how to test the **BseFetcher Stateless API** using Postman.

## Prerequisites
1. Ensure the application is running:
   ```powershell
   & .\.maven\apache-maven-3.9.6\bin\mvn.cmd spring-boot:run
   ```
2. App should be running on `http://localhost:8080`.

## Importing the Collection
1. Open **Postman**.
2. Click **Import** (Top left).
3. Drag and drop the file `BseFetcher_Collection.json` located in the project root.
4. A new collection named **BseFetcher API Tests** will appear.

## Test Cases

### 1. Fetch Reliance (Standard Success)
- **Method**: GET
- **URL**: `http://localhost:8080/api/v1/company/500325`
- **Expected Result**: 
    - Status: `200 OK`
    - Body: JSON object containing `ratios`, `quarterlyResults`, etc.

### 2. Fetch TCS (Another Company)
- **Method**: GET
- **URL**: `http://localhost:8080/api/v1/company/532540`
- **Expected Result**: 
    - Status: `200 OK`
    - Body: Valid JSON data.

### 3. Rate Limit / Resilience Test
- **Method**: GET
- **URL**: `http://localhost:8080/api/v1/company/500325`
- **Instruction**: Click "Send" rapidly 5-10 times.
- **Expected Result**:
    - Initially: `200 OK`
    - After multiple hits in < 5s: The Circuit Breaker may open or timeout.
    - Status: `503 Service Unavailable` or `504 Gateway Timeout`.
    - This confirms Resilience4j is working.

### 4. Invalid Scrip Code
- **Method**: GET
- **URL**: `http://localhost:8080/api/v1/company/000000`
- **Expected Result**:
    - Status: `500 Internal Server Error` (with message "Failed to fetch page...") due to Screener returning 404/Error page which parser might not handle as a valid company.

## CURL Alternative
If you prefer CLI testing:

```bash
# Success
curl -X GET http://localhost:8080/api/v1/company/500325

# Error
curl -X GET http://localhost:8080/api/v1/company/000000
```
