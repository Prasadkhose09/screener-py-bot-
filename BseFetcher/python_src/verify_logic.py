
from service import CompanyService
import json
import sys

def test_fetch():
    print("Testing CompanyService...")
    service = CompanyService()
    try:
        # Test 1: Fetch Shakti Pumps
        print("Fetching Shakti Pumps...")
        response = service.get_company_data("Shakti Pumps")
        if response.companyName:
            print(f"Success! Fetched: {response.companyName}")
            print(f"Current Price: {response.currentPrice}")
            
            if response.quarterlyResults:
                print("\n--- Verification of Flattened Structure ---")
                print(f"Quarterly Results Type: {type(response.quarterlyResults)}")
                if len(response.quarterlyResults) > 0:
                    first_row = response.quarterlyResults[0]
                    print(f"First Row Type: {type(first_row)}")
                    print(f"First Row Content: {first_row}")
            else:
                print("\nWarning: No quarterly results found to verify structure.")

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
        import traceback
        traceback.print_exc()

if __name__ == "__main__":
    test_fetch()
