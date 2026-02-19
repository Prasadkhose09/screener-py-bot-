
from dataclasses import dataclass, field
from typing import List, Dict, Optional

@dataclass
class Section:
    title: str
    headers: List[str]
    rows: List[List[str]]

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

    # Detailed sections
    ratios: Dict[str, str] = field(default_factory=dict)
    quarterlyResults: Optional[Section] = None
    profitLoss: Optional[Section] = None
    balanceSheet: Optional[Section] = None
    cashFlow: Optional[Section] = None
    shareholdingPattern: Optional[Section] = None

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
            "quarterlyResults": self.quarterlyResults.__dict__ if self.quarterlyResults else None,
            "balanceSheet": self.balanceSheet.__dict__ if self.balanceSheet else None,
            "cashFlow": self.cashFlow.__dict__ if self.cashFlow else None,
            "profitLoss": self.profitLoss.__dict__ if self.profitLoss else None,
            "ratios": self.ratios,
            "shareholdingPattern": self.shareholdingPattern.__dict__ if self.shareholdingPattern else None,
            "parsingWarnings": self.parsingWarnings
        }
