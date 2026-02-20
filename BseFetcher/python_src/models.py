
from dataclasses import dataclass, field
from typing import List, Dict, Optional, Any

@dataclass
class CompanyResponse:
    scripCode: str = ""
    companyName: str = ""
    currentPrice: str = ""
    marketCap: str = ""
    highLow: str = ""
    stockPe: str = ""
    bookValue: str = ""
    dividendYield: str = ""
    roce: str = ""
    roe: str = ""
    faceValue: str = ""

    # Detailed sections - now lists of dictionaries
    ratios: Dict[str, str] = field(default_factory=dict)
    quarterlyResults: List[Dict[str, Any]] = field(default_factory=list)
    profitLoss: List[Dict[str, Any]] = field(default_factory=list)
    balanceSheet: List[Dict[str, Any]] = field(default_factory=list)
    cashFlow: List[Dict[str, Any]] = field(default_factory=list)
    shareholdingPattern: List[Dict[str, Any]] = field(default_factory=list)

    parsingWarnings: List[str] = field(default_factory=list)

    def to_dict(self):
        """Convert the dataclass to a dictionary for JSON serialization."""
        return {
            "scripCode": self.scripCode,
            "companyName": self.companyName,
            "currentPrice": self.currentPrice,
            "marketCap": self.marketCap,
            "highLow": self.highLow,
            "stockPe": self.stockPe,
            "bookValue": self.bookValue,
            "dividendYield": self.dividendYield,
            "roce": self.roce,
            "roe": self.roe,
            "faceValue": self.faceValue,
            "quarterlyResults": self.quarterlyResults,
            "balanceSheet": self.balanceSheet,
            "cashFlow": self.cashFlow,
            "profitLoss": self.profitLoss,
            "ratios": self.ratios,
            "shareholdingPattern": self.shareholdingPattern,
            "parsingWarnings": self.parsingWarnings
        }
