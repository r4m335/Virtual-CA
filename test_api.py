import requests
import sys
import json

try:
    with open('C:/mini project/Virtual CA/sample_bank_statement.csv', 'rb') as f:
        res = requests.post('http://127.0.0.1:8000/api/process-bank-statement', files={'file': f})
    
    print(f"Status Code: {res.status_code}")
    print(json.dumps(res.json(), indent=2))
    if res.status_code == 200:
        print("SUCCESS")
        sys.exit(0)
    else:
        print("FAILED")
        sys.exit(1)
except Exception as e:
    print(f"Error: {e}")
    sys.exit(1)
