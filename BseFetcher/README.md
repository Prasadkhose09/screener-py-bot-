# BSE Data Fetcher Bot

A Java application to fetch real-time company data from **BSE India** and store it in both **Excel** and **SQLite Database**.

## features
- Fetches Stock Price, Change, % Change, and Update Time.
- Stores data in `BseData.xlsx`.
- Stores data in `bse_bot.db` (SQLite).
- Supports fetching multiple companies (comma-separated).

## Prerequisites
- **Java 17** or higher.
- **Maven** (for dependency management and running).

## Setup & Run

1.  **Install Maven**: If you don't have Maven installed, download and install it from [maven.apache.org](https://maven.apache.org/download.cgi).
    - Verify with `mvn -version`.

2.  **Build the project**:
    ```bash
    cd e:/Bot/BseFetcher
    mvn clean install
    ```

3.  **Run the Bot**:
    ```bash
    mvn exec:java
    ```

4.  **Usage**:
    - Enter a Scrip Code (e.g., `500325` for Reliance).
    - Enter multiple codes separated by commas (e.g., `500325, 532540, 500209`).
    - Type `exit` to stop.

## Output
- **Excel**: `BseData.xlsx` will be created/updated in the project root.
- **Database**: `bse_bot.db` will be created/updated in the project root.

## Dependencies
- `Jsoup`: HTML Parsing (Fallback/Util).
- `Jackson`: JSON Parsing.
- `Apache POI`: Excel manipulation.
- `SQLite JDBC`: Database connectivity.
