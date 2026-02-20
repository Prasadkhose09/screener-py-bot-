
from bs4 import BeautifulSoup
from typing import List, Dict, Optional, Any
from models import CompanyResponse

class ScreenerParser:
    def parse(self, html: str) -> CompanyResponse:
        try:
            soup = BeautifulSoup(html, 'html.parser')
            response = CompanyResponse()
            warnings: List[str] = []

            # 1. Basic Info
            h1 = soup.find('h1')
            response.companyName = h1.text.strip() if h1 else ""
            response.scripCode = "Unknown" 

            # 2. Ratios (Top Section)
            ratios: Dict[str, str] = {}
            top_ratios = soup.select("#top-ratios li")
            for item in top_ratios:
                name = item.select_one(".name").text.strip() if item.select_one(".name") else ""
                value_elem = item.select_one(".value .number")
                value = value_elem.text.strip() if value_elem else ""
                
                if not value:
                     value_elem_fallback = item.select_one(".value")
                     value = value_elem_fallback.text.strip() if value_elem_fallback else ""

                if name:
                    ratios[name] = value

            response.ratios = ratios
            
            # Map specific fields
            response.currentPrice = ratios.get("Current Price", "0.00")
            response.marketCap = ratios.get("Market Cap", "0.00")
            response.highLow = ratios.get("High / Low", "0.00 / 0.00")
            response.stockPe = ratios.get("Stock P/E", "0.00")
            response.bookValue = ratios.get("Book Value", "0.00")
            response.dividendYield = ratios.get("Dividend Yield", "0.00")
            response.roce = ratios.get("ROCE", "0.00")
            response.roe = ratios.get("ROE", "0.00")
            response.faceValue = ratios.get("Face Value", "0.00")

            # 3. Parse Tables
            response.quarterlyResults = self._parse_section(soup, "#quarters table", "Quarterly Results", warnings)
            response.profitLoss = self._parse_section(soup, "#profit-loss table", "Profit & Loss", warnings)
            response.balanceSheet = self._parse_section(soup, "#balance-sheet table", "Balance Sheet", warnings)
            response.cashFlow = self._parse_section(soup, "#cash-flow table", "Cash Flow", warnings)

            # Shareholding
            shareholding = self._parse_section(soup, "#shareholding table", "Shareholding Pattern", warnings)
            if not shareholding:
                 shareholding = self._parse_section(soup, "#investors table", "Shareholding Pattern", warnings)
            response.shareholdingPattern = shareholding

            response.parsingWarnings = warnings
            return response

        except Exception as e:
            # print(f"Error parsing HTML: {e}") # Debug
            raise Exception(f"Failed to parse Screener HTML: {str(e)}")

    def _parse_section(self, soup: BeautifulSoup, selector: str, title: str, warnings: List[str]) -> List[Dict[str, Any]]:
        table = soup.select_one(selector)
        if not table:
            warnings.append(f"Section not found: {title}")
            return []

        headers = [th.text.strip() for th in table.select("thead th")]
        
        # Determine the key for the first column (Metric Name)
        if headers:
            if not headers[0]:
                headers[0] = "Particulars"
        
        rows = []
        for tr in table.select("tbody tr"):
            row_data = [td.text.strip() for td in tr.select("td")]
            if row_data:
                # Zip headers with row data to create a dictionary
                # Use min length to avoid errors if structures mismatch slightly
                row_dict = dict(zip(headers, row_data))
                rows.append(row_dict)

        return rows
