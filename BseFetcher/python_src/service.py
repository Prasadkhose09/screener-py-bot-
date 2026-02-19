
import logging
from client import ScreenerClient
from parser import ScreenerParser
from models import CompanyResponse

# Setup logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

class CompanyService:
    def __init__(self):
        self.client = ScreenerClient()
        self.parser = ScreenerParser()

    def get_company_data(self, company_name_or_code: str) -> CompanyResponse:
        logger.info(f"Searching for company: {company_name_or_code}")

        # 1. Search for the company to get the correct slug
        slug = self.client.search_company(company_name_or_code)
        logger.info(f"Resolved '{company_name_or_code}' to slug: '{slug}'")

        # 2. Fetch data using the resolved slug
        html = self.client.fetch_company_page(slug)
        logger.info(f"Parsing data for slug: {slug}")

        # 3. Parse the HTML
        response = self.parser.parse(html)
        response.scripCode = company_name_or_code # Echo back the input

        return response
