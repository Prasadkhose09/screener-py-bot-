
from flask import Flask, jsonify, request
from flask_cors import CORS
from service import CompanyService
from client import CompanyNotFoundException, ScreenerScrapingException
import logging
from datetime import datetime

app = Flask(__name__)
CORS(app)
app.json.sort_keys = False
service = CompanyService()

# --- Error Handlers ---
@app.errorhandler(CompanyNotFoundException)
def handle_not_found(error):
    return build_error_response(str(error), 404)

@app.errorhandler(ScreenerScrapingException)
def handle_scraping_error(error):
    return build_error_response(f"Failed to parse data from Screener: {str(error)}", 500)

@app.errorhandler(Exception)
def handle_global_error(error):
    return build_error_response(f"An unexpected error occurred: {str(error)}", 500)

def build_error_response(message, status_code):
    return jsonify({
        "timestamp": datetime.now().isoformat(),
        "status": status_code,
        "error": "Not Found" if status_code == 404 else "Internal Server Error",
        "message": message
    }), status_code

# --- Routes ---
@app.route('/api/v1/company/<scrip_code>', methods=['GET'])
def get_company_details(scrip_code):
    try:
        response = service.get_company_data(scrip_code)
        return jsonify(response.to_dict())
    except Exception as e:
        # Re-raise known exceptions to be caught by error handlers
        if isinstance(e, (CompanyNotFoundException, ScreenerScrapingException)):
            raise e
        # Log unexpected errors
        app.logger.error(f"Error processing request for {scrip_code}: {e}")
        raise e

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
