
from service import CompanyService
import json

def test_fetch():
    print("Testing CompanyService...")
    service = CompanyService()
    try:
        # Test 1: Fetch Reliance
        print("Fetching Reliance (500325)...")
        response = service.get_company_data("500325")
        if response.companyName:
            print(f"Success! Fetched: {response.companyName}")
            print(f"Current Price: {response.currentPrice}")
        else:
            print("Failed: Company name is empty")

        # Test 2: Invalid Company
        print("\nFetching Invalid Company (000000)...")
        try:
            service.get_company_data("000000")
            print("Failed: Should have raised an exception")
        except Exception as e:
            print(f"Success! Caught expected exception: {e}")

    except Exception as e:
        print(f"Test Failed with exception: {e}")

if __name__ == "__main__":
    test_fetch()
