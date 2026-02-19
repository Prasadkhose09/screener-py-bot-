
import requests
from tenacity import retry, stop_after_attempt, wait_fixed, retry_if_exception_type

class CompanyNotFoundException(Exception):
    pass

class ScreenerScrapingException(Exception):
    pass

class ScreenerClient:
    def __init__(self):
        self.base_url = "https://www.screener.in"
        self.headers = {
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
        }
        self.session = requests.Session()
        self.session.headers.update(self.headers)

    @retry(stop=stop_after_attempt(3), wait=wait_fixed(2), retry=retry_if_exception_type(requests.RequestException))
    def fetch_company_page(self, slug: str) -> str:
        """Fetch the HTML content of the company page."""
        try:
            url = f"{self.base_url}/company/{slug}/"
            response = self.session.get(url, timeout=10)
            if response.status_code == 404:
                raise CompanyNotFoundException(f"Company page not found for slug: {slug}")
            response.raise_for_status()
            return response.text
        except requests.RequestException as e:
            raise ScreenerScrapingException(f"Failed to fetch page for {slug}: {str(e)}") from e

    @retry(stop=stop_after_attempt(3), wait=wait_fixed(2), retry=retry_if_exception_type(requests.RequestException))
    def search_company(self, query: str) -> str:
        """Search for a company by query and return its slug."""
        try:
            url = f"{self.base_url}/api/company/search/?q={query}"
            response = self.session.get(url, timeout=10)
            response.raise_for_status()
            results = response.json()

            if not results:
                raise CompanyNotFoundException(f"No company found for query: {query}")

            # Extract slug from URL (e.g., "/company/RELIANCE/" -> "RELIANCE")
            company_url = results[0].get('url', '')
            if company_url.startswith("/company/"):
                company_url = company_url[len("/company/"):]
            if company_url.endswith("/"):
                company_url = company_url[:-1]
            
            return company_url

        except requests.RequestException as e:
            raise ScreenerScrapingException(f"Failed to search company: {query}", e)
